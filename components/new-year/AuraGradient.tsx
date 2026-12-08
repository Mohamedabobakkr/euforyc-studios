'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

import staticImageLoader from '@/lib/imageLoader';
import styles from './aura.module.css';

/**
 * The aura behind the New Year pages (/seven and /reset): one soft ribbon of
 * light crossing the hero, slowly alive.
 *
 * The field is the noise of the /flash gradient (FlashGradient.tsx), with the
 * same camera-in-sphere construction, reshaped into the single ribbon of the
 * Euforyc Seven artwork. The recipe is the artwork's own gradient.py, ported
 * line for line to the fragment shader: the same value noise, the same view,
 * then L = ((1 - sin(ux * freq + off)) / 2) ^ gamma, coloured through a ramp,
 * with a faint swell in the ground and film grain. Raw WebGL1, no library.
 *
 * Two tones from the one shader: "day" is a dark ribbon on the cream ground,
 * "night" a light ribbon on the ink ground.
 *
 * Where it sits. The hero is a grid of three rows: its top copy, a middle
 * row, its bottom copy. This component is placed straight inside that grid
 * and puts itself in the middle row. The artwork's frame is mapped onto that
 * row so that the ribbon crosses it from the upper left to the lower right,
 * as it does in story-day.html and story-night.html, whatever the size of the
 * screen and however the copy wraps.
 *
 * Legibility is built in, not painted on. The ribbon is only let through
 * inside the middle row (`window` below): above and below it the field is
 * plain ground, at every moment of the drift. The hero's copy lives in the
 * other two rows, so text never sits on the ribbon: no box, scrim or text
 * shadow is involved. The one thing that does sit on it is what this
 * component is given as children (the "777"), which is held at the ribbon's
 * centre line: the drift is zero at that point, so the ribbon never slides
 * out from under it.
 *
 * It moves: the ribbon opens and closes along its length, for ever, and
 * swings a little about its centre. It never leaves the hero's middle row,
 * and at that row's edges it is held to the artwork (EDGE_HOLD), so the
 * window never cuts an open ribbon along a straight line.
 * Under the "777" it may open but never close, so the type always has the
 * ribbon behind it. With a mouse, it also opens towards the cursor.
 *
 * Kind to phones, as FlashGradient is: drawn at half the layout resolution or
 * less, 60 frames a second, a low-power context, paused when the tab is
 * hidden or the hero is off screen, one still frame under reduced motion,
 * recovery after a lost context. The first paint, and what stays when WebGL
 * is missing, is the artwork's own still image, shown through the same
 * window in the same place; the canvas fades in over it.
 */

export type AuraTone = 'day' | 'night';

// ---------------------------------------------------------------------------
// Colour: the ramps of gradient.py, from the ground (0) to the ribbon's core (1)
// ---------------------------------------------------------------------------

// Brand tokens (app/globals.css) and the artwork's two in-between greens
const INK = '#1a260e'; // --eu-ink
const GREEN = '#2a3a21'; // --eu-green
const SAGE = '#3d4a33'; // --eu-sage
const CREAM = '#fffcf2'; // --eu-cream
const BEIGE = '#f5f0e8'; // --eu-beige
const PALE = '#c9d6bd';
const MID = '#7d9070';

type Ramp = [at: number, colour: string][];

const RAMPS: Record<AuraTone, Ramp> = {
  // RAMP_DAY
  day: [
    [0, CREAM],
    [0.22, '#eef0e2'],
    [0.42, PALE],
    [0.62, MID],
    [0.8, SAGE],
    [0.92, GREEN],
    [1, INK],
  ],
  // RAMP_NIGHT
  night: [
    [0, INK],
    [0.25, '#22301a'],
    [0.45, SAGE],
    [0.65, MID],
    [0.82, PALE],
    [0.93, BEIGE],
    [1, CREAM],
  ],
};

const glsl = (value: number) => (Number.isInteger(value) ? value.toFixed(1) : String(value));
const vec3 = (hex: string) =>
  `vec3(${[1, 3, 5].map((at) => (parseInt(hex.slice(at, at + 2), 16) / 255).toFixed(5)).join(', ')})`;

/** The ramp as shader code: straight lines between the stops, as gradient.py draws them */
const rampSource = (ramp: Ramp) =>
  ramp
    .slice(1)
    .map(([at, colour], index) => {
      const from = ramp[index][0];
      return `  c = mix(c, ${vec3(colour)}, clamp((L - ${glsl(from)}) / ${glsl(at - from)}, 0.0, 1.0));`;
    })
    .join('\n');

// ---------------------------------------------------------------------------
// The frame: gradient.py's numbers, and where its ribbon lies
// ---------------------------------------------------------------------------

// render(): time, rx, ry, roll, srz, sry, freq, off, gamma
const REST_TIME = 0.8697;
const VIEW = { rx: 0.4068, ry: 2.8991, roll: 0 };
const SPHERE = { rz: 0.5591, ry: 0 };
const FREQ = 40;
const OFF = 0;
// gamma is 4: the shader squares twice, which is the same thing

interface Frame {
  /** tan(fov / 2) across and down: what gradient.py multiplies nx and ny by */
  ref: [number, number];
  /**
   * The part of the frame's height that is mapped onto the hero's middle row,
   * from `from` for `span` (both as shares of the frame's height). Measured on
   * the stills: it holds the whole of the ribbon, edge to edge of the screen.
   */
  from: number;
  span: number;
  /** The ribbon fades in over this much at the top of that part, and out at its bottom */
  fadeIn: number;
  fadeOut: number;
  /** How far down the frame the ribbon's centre line is, half way across: where the artwork sets its "777" */
  anchor: number;
}

const tanHalf = (fov: number) => Math.tan((fov * Math.PI) / 360);

// Phones and anything else held upright: the story artwork (1080 x 1920, fov 88)
const PORTRAIT: Frame = {
  ref: [tanHalf(88) * (1080 / 1920), tanHalf(88)],
  from: 0.17,
  span: 0.72,
  fadeIn: 0.065,
  fadeOut: 0.055,
  anchor: 0.511,
};

// Everything wider than it is tall: the post artwork (1080 x 1350, fov 75)
const LANDSCAPE: Frame = {
  ref: [tanHalf(75) * (1080 / 1350), tanHalf(75)],
  from: 0.1,
  span: 0.91,
  fadeIn: 0.08,
  fadeOut: 0.06,
  anchor: 0.53,
};

const LANDSCAPE_QUERY = '(orientation: landscape)';

// ---------------------------------------------------------------------------
// The drift
// ---------------------------------------------------------------------------

/**
 * The swing: the whole ribbon leans a little about its centre, and keeps the
 * artwork's line (no kinks, no ripples). FlashGradient drifts at 0.3 a second.
 */
const DRIFT_PER_SECOND = 0.18;
/** The most the swing may turn the field at any point, in radians. Zero at the ribbon's centre. */
const SWAY = 0.42;
/** Much broader than the ribbon's own shape, so it swings as one piece */
const SWAY_SCALE = 0.5;

/**
 * The opening: the motion the eye follows. The ribbon is ((1 - sin) / 2) ^ g
 * and the artwork's g is 4. Here g moves: lower and the ribbon opens out into
 * a broad soft band, higher and it closes to a fine line, like silk turning
 * its face and then its edge to the light. Two things move it at once: a
 * twist that travels along the ribbon, so one part opens while another
 * closes, and a slower breath of the whole. After the hero of identeti.com,
 * whose pools open and close as its noise slice breathes.
 */
const REST_GAMMA = 4;
/**
 * How far it opens and closes, as powers of e either side of the artwork's g:
 * 4 / e^0.6 = 2.2, 4 * e^1.5 = 18. It opens less than it closes: any wider and
 * the open band meets the edge of the hero's middle row, which shows as a
 * straight line.
 */
const OPEN_REACH = 0.6;
const CLOSE_REACH = 1.5;
/** Radians a second the twist travels along the ribbon: one full turn passes in about 4.5 seconds */
const TWIST_SPEED = 1.4;
/** How many turns of the twist lie along the ribbon at once */
const TWIST_TURNS = 0.85;
/** Radians a second of the whole ribbon's breath: about 8 seconds in and out */
const BREATH_SPEED = 0.8;
/** How much of the opening is the travelling twist, and how much the breath */
const TWIST_SHARE = 0.62;
const BREATH_SHARE = 0.38;
/**
 * At the edges of the hero's middle row the ribbon is held to the artwork: it
 * does not swing there and it does not open, though it may still close. The
 * row's window cuts the ribbon off along a straight line, and a ribbon that
 * has swung or opened into that line shows it; the artwork's own soft edge
 * does not. The hold lets go over this share of the row's height, measured in
 * from where the window is fully open, so the middle of the row moves freely.
 */
const EDGE_HOLD = 0.2;
/** With a mouse: the ribbon opens towards the cursor. How strongly, and how wide the opening is (share of the hero's width) */
const POINTER_PULL = 0.7;
const POINTER_REACH = 0.16;
/** The drift eases in, so the first frames are the still image exactly */
const SWAY_EASE_SECONDS = 3;

/**
 * 60 frames a second. The drift is slow, so at 30 each frame is a visible step
 * and the grain flickers; at 60 both blend. The step is taken from the real
 * time between frames, so the speed of the drift is the same at any rate.
 */
const FPS = 60;
/** Buffer pixels per layout pixel: half resolution, whatever the screen's density */
const RESOLUTION = 0.5;
const MAX_BUFFER_SIDE = 760;
/** Film grain, on the buffer's own pixels: coarser than the stills' grain, so it is set fainter */
const GRAIN: Record<AuraTone, number> = { day: 0.02, night: 0.022 };

// ---------------------------------------------------------------------------
// The stills: gradient.py's own renders, pre-sized by tools/static-images.mjs
// ---------------------------------------------------------------------------

// A soft gradient needs no more than this many pixels across, on any screen
const STILL_WIDTH = 640;
const still = (src: string) => staticImageLoader({ src, width: STILL_WIDTH });

const STILLS: Record<AuraTone, { portrait: string; landscape: string }> = {
  day: { portrait: still('/new-year/aura-story-day.jpg'), landscape: still('/new-year/aura-day.jpg') },
  night: { portrait: still('/new-year/aura-story-night.jpg'), landscape: still('/new-year/aura-night.jpg') },
};

// ---------------------------------------------------------------------------
// The shader
// ---------------------------------------------------------------------------

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const fragmentSource = (tone: AuraTone) => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform vec4 uFrame;    // where the artwork's frame lies on the canvas: left, top, width, height (0 to 1, from the top left)
uniform vec2 uRef;      // the frame's reach across and down: tan(fov / 2) * aspect, tan(fov / 2)
uniform vec4 uWindow;   // the ribbon shows between these heights of the frame: fades in from x to y, out from z to w
uniform vec3 uAnchor;   // the point of the field at the ribbon's centre, where the drift is nil
uniform float uTime;    // the drift
uniform float uSway;    // how far the drift may bend the field (radians at most)
uniform float uOpen;    // how much of the opening is in play: 0 is the artwork exactly, 1 is all of it
uniform float uTwist;   // the phase of the twist that travels along the ribbon
uniform float uBreath;  // the breath of the whole ribbon, -1 (open) to 1 (closed)
uniform float uPin;     // 1 when type sits on the ribbon's centre: there it may open, never close
uniform vec2 uPointer;  // the cursor: how far across the canvas (0 to 1), and how much it counts (0 to 1)
uniform float uGrain;   // which frame of film grain
uniform mat3 uView;
uniform mat3 uSphere;

// The /flash shader's value noise, unchanged
float mod289(float x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
vec4 perm(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}

float noise(vec3 p){
  vec3 a = floor(p);
  vec3 d = p - a;
  d = d * d * (3.0 - 2.0 * d);
  vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
  vec4 k1 = perm(b.xyxy);
  vec4 k2 = perm(k1.xyxy + b.zzww);
  vec4 c = k2 + a.zzzz;
  vec4 k3 = perm(c);
  vec4 k4 = perm(c + 1.0);
  vec4 o1 = fract(k3 * (1.0 / 41.0));
  vec4 o2 = fract(k4 * (1.0 / 41.0));
  vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
  vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);
  return o4.y * d.y + o4.x * (1.0 - d.y);
}

// From the ground (0) to the core of the ribbon (1)
vec3 ramp(float L){
  vec3 c = ${vec3(RAMPS[tone][0][1])};
${rampSource(RAMPS[tone])}
  return c;
}

// Film grain: one value per buffer pixel, a new arrangement each grain frame
float grain(vec2 p){
  p = 50.0 * fract(p * 0.3183099 + vec2(0.71, 0.113));
  return -1.0 + 2.0 * fract(p.x * p.y * (p.x + p.y));
}

void main() {
  vec2 st = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes; // 0 to 1, from the top left
  vec2 f = (st - uFrame.xy) / uFrame.zw;                           // 0 to 1 across the artwork's frame
  // gradient.py's construction: a camera inside a sphere
  vec3 dir = uView * vec3((f.x * 2.0 - 1.0) * uRef.x, (1.0 - f.y * 2.0) * uRef.y, -1.0);
  vec3 vp = (uSphere * (64.0 * normalize(dir))) * 0.03;

  // How free the ribbon is here: held at the edges of the hero's middle row,
  // let go a little way in
  float free = smoothstep(0.0, ${glsl(EDGE_HOLD)} * (uWindow.w - uWindow.x), min(f.y - uWindow.y, uWindow.z - f.y));

  // The approved frame, bent a little by the drift. The bending is measured
  // from the ribbon's centre, so there it is always nil.
  float n = noise(vp + ${glsl(REST_TIME)});
  n += uSway * free * (noise(vp * ${glsl(SWAY_SCALE)} + uTime) - noise(uAnchor * ${glsl(SWAY_SCALE)} + uTime));
  float ux = (cos(n) * vp.x - sin(n) * vp.y) * 0.05;

  // The opening, from -1 (wide open) to 1 (closed to a line): a twist that
  // travels along the ribbon, the breath of the whole, and the cursor's pull
  float along = f.x + 0.35 * (noise(vp * 0.5 + uTime) - 0.5);
  float w = ${glsl(TWIST_SHARE)} * sin(along * ${glsl(TWIST_TURNS * 2 * Math.PI)} - uTwist) + ${glsl(BREATH_SHARE)} * uBreath;
  float near = (st.x - uPointer.x) / ${glsl(POINTER_REACH)};
  w -= uPointer.y * ${glsl(POINTER_PULL)} * exp(-0.5 * near * near);
  w = clamp(w, -1.0, 1.0);
  // Where type sits on the ribbon it never closes
  w = mix(w, min(w, 0.0), uPin * (1.0 - smoothstep(0.1, 0.3, abs(f.x - 0.5))));
  // At the row's edges it may close but not open
  w = max(w, 0.0) + min(w, 0.0) * free;
  w *= uOpen;
  float g = ${glsl(REST_GAMMA)} * exp(w * mix(${glsl(OPEN_REACH)}, ${glsl(CLOSE_REACH)}, step(0.0, w)));

  // One soft ribbon: ((1 - sin) / 2) ^ g, and g is 4 in the artwork
  float L = pow(max((1.0 - sin(ux * ${glsl(FREQ)} + ${glsl(OFF)})) * 0.5, 0.0001), g);

  // The ribbon is let through in the hero's middle row and nowhere else:
  // the copy above and below it stands on plain ground
  L *= smoothstep(uWindow.x, uWindow.y, f.y) * (1.0 - smoothstep(uWindow.z, uWindow.w, f.y));

  vec3 col = ramp(L);
  // A faint drift in the ground
  float swell = noise(vp * 0.55 - uTime * 0.6 + 7.3);
  col -= 0.03 * smoothstep(0.3, 0.9, swell) * (1.0 - L);

  col += grain(gl_FragCoord.xy + uGrain) * ${glsl(GRAIN[tone])};
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

/** Column-major mat3 helpers for gl.uniformMatrix3fv */
const mulM3 = (a: number[], b: number[]) => {
  const r = new Array<number>(9).fill(0);
  for (let c = 0; c < 3; c++)
    for (let row = 0; row < 3; row++) for (let k = 0; k < 3; k++) r[c * 3 + row] += a[k * 3 + row] * b[c * 3 + k];
  return r;
};
const applyM3 = (m: number[], v: number[]) => [0, 1, 2].map((row) => m[row] * v[0] + m[3 + row] * v[1] + m[6 + row] * v[2]);
const rotXM = (a: number) => [1, 0, 0, 0, Math.cos(a), Math.sin(a), 0, -Math.sin(a), Math.cos(a)];
const rotYM = (a: number) => [Math.cos(a), 0, -Math.sin(a), 0, 1, 0, Math.sin(a), 0, Math.cos(a)];
const rotZM = (a: number) => [Math.cos(a), Math.sin(a), 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 1];
const VIEW_M3 = mulM3(mulM3(rotYM(VIEW.ry), rotXM(VIEW.rx)), rotZM(VIEW.roll));
const SPHERE_M3 = mulM3(rotZM(SPHERE.rz), rotYM(SPHERE.ry));

/** The point of the field under the middle of the frame, `anchor` of the way down it */
function anchorPoint(frame: Frame): number[] {
  const dir = applyM3(VIEW_M3, [0, (1 - frame.anchor * 2) * frame.ref[1], -1]);
  const length = Math.hypot(dir[0], dir[1], dir[2]);
  return applyM3(
    SPHERE_M3,
    dir.map((part) => (64 * part) / length)
  ).map((part) => part * 0.03);
}

/** A shader, sent off to compile. Whether it did is read later, from the program's link. */
function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/**
 * Runs once the still image has been painted and the browser has a quiet
 * moment. Asking for a WebGL context can hold the main thread, so the canvas
 * waits its turn rather than delay the page's first paint, which is the still.
 */
function whenSettled(still: HTMLImageElement | null, run: () => void): () => void {
  let cancelled = false;
  let frame = 0;
  let idle = 0;
  let timer = 0;
  const settle = () => {
    if (cancelled) return;
    // Two frames on, the one with the still in it has been painted
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(run, { timeout: 1000 });
        else timer = window.setTimeout(run, 60);
      });
    });
  };
  // decode() settles when the still is ready to paint, or cannot be had at all
  if (still) still.decode().then(settle, settle);
  else settle();
  return () => {
    cancelled = true;
    if (frame) cancelAnimationFrame(frame);
    if (idle) window.cancelIdleCallback(idle);
    if (timer) window.clearTimeout(timer);
  };
}

/** The frame's numbers, handed to the stylesheet so the still image sits exactly where the shader draws */
const frameVars = (prefix: string, frame: Frame) => ({
  [`--aura-${prefix}-from`]: frame.from,
  [`--aura-${prefix}-span`]: frame.span,
  [`--aura-${prefix}-in`]: frame.fadeIn,
  [`--aura-${prefix}-out`]: frame.fadeOut,
  [`--aura-${prefix}-anchor`]: frame.anchor,
});
const FRAME_VARS = { ...frameVars('p', PORTRAIT), ...frameVars('l', LANDSCAPE) } as CSSProperties;

export default function AuraGradient({
  tone,
  children,
}: {
  tone: AuraTone;
  /** Set on the ribbon itself, at its centre: the one piece of type that is meant to sit on it */
  children?: ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stillRef = useRef<HTMLImageElement>(null);
  /** Type sits on the ribbon's centre: there it may open, never close */
  const pinned = children != null;

  useEffect(() => {
    const canvas = canvasRef.current;
    const frameBox = frameRef.current;
    if (!canvas || !frameBox) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const landscape = window.matchMedia(LANDSCAPE_QUERY);
    let disposed = false;
    let raf = 0;
    let waiting = 0; // the frame request that is waiting for the shader
    let onScreen = true;
    let teardown: (() => void) | null = null;
    let live: { render(): void; sync(): void } | null = null;

    const setup = () => {
      const gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
      if (!gl || gl.isContextLost()) return;

      const vertex = compile(gl, gl.VERTEX_SHADER, VERT);
      const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource(tone));
      const program = gl.createProgram();
      if (!vertex || !fragment || !program) return;
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);

      // Give the context back once the canvas has really left the page. Not at
      // once: React's development mode remounts on the same canvas, and a
      // context lost on purpose can never be had again from it.
      const giveBack = () => {
        window.setTimeout(() => {
          if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext();
        });
      };
      teardown = () => {
        gl.deleteProgram(program);
        giveBack();
      };

      // Where the browser compiles away from the main thread, wait for it frame
      // by frame: asking for the link's result early would hold the page until
      // it was ready.
      const parallel = gl.getExtension('KHR_parallel_shader_compile');
      const whenLinked = () => {
        waiting = 0;
        if (disposed || gl.isContextLost()) return;
        if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
          waiting = requestAnimationFrame(whenLinked);
          return;
        }
        // A shader that did not compile shows here too
        if (gl.getProgramParameter(program, gl.LINK_STATUS)) begin();
      };

      const begin = () => {
        gl.useProgram(program);

        // One triangle that covers the canvas
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(program, 'aPos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const uniform = (name: string) => gl.getUniformLocation(program, name);
        const uRes = uniform('uRes');
        const uFrame = uniform('uFrame');
        const uRef = uniform('uRef');
        const uWindow = uniform('uWindow');
        const uAnchor = uniform('uAnchor');
        const uTime = uniform('uTime');
        const uSway = uniform('uSway');
        const uOpen = uniform('uOpen');
        const uTwist = uniform('uTwist');
        const uBreath = uniform('uBreath');
        const uPointer = uniform('uPointer');
        gl.uniform1f(uniform('uPin'), pinned ? 1 : 0);
        const uGrain = uniform('uGrain');
        gl.uniformMatrix3fv(uniform('uView'), false, new Float32Array(VIEW_M3));
        gl.uniformMatrix3fv(uniform('uSphere'), false, new Float32Array(SPHERE_M3));

        let time = 0;
        let moving = 0; // seconds the drift has run, for its ease in
        // The cursor, eased: where it is across the canvas, and how much it counts
        const pointer = { x: 0.5, pull: 0, toX: 0.5, toPull: 0, last: 0 };
        const onPointer = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const on = canvas.getBoundingClientRect();
          if (on.width < 1 || event.clientY < on.top || event.clientY > on.bottom) {
            pointer.toPull = 0;
            return;
          }
          pointer.toX = (event.clientX - on.left) / on.width;
          pointer.toPull = 1;
          pointer.last = performance.now();
        };
        window.addEventListener('pointermove', onPointer, { passive: true });
        let grainFrame = 0;
        let lastDraw = 0;

        const resize = () => {
          const longest = Math.max(canvas.clientWidth, canvas.clientHeight, 1);
          const scale = Math.min(RESOLUTION, MAX_BUFFER_SIDE / longest);
          const width = Math.max(1, Math.round(canvas.clientWidth * scale));
          const height = Math.max(1, Math.round(canvas.clientHeight * scale));
          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
            gl.viewport(0, 0, width, height);
          }
        };

        const render = () => {
          resize();
          // The artwork's frame is wherever the stylesheet has put the still image
          const frame = landscape.matches ? LANDSCAPE : PORTRAIT;
          const on = canvas.getBoundingClientRect();
          const box = frameBox.getBoundingClientRect();
          if (on.width < 1 || on.height < 1 || box.width < 1 || box.height < 1) return;
          gl.uniform2f(uRes, canvas.width, canvas.height);
          gl.uniform4f(uFrame, (box.left - on.left) / on.width, (box.top - on.top) / on.height, box.width / on.width, box.height / on.height);
          gl.uniform2f(uRef, frame.ref[0], frame.ref[1]);
          gl.uniform4f(
            uWindow,
            frame.from,
            frame.from + frame.fadeIn,
            frame.from + frame.span - frame.fadeOut,
            frame.from + frame.span
          );
          gl.uniform3fv(uAnchor, anchorPoint(frame));
          gl.uniform1f(uTime, time);
          const eased = Math.min(1, moving / SWAY_EASE_SECONDS);
          const ease = eased * eased * (3 - 2 * eased);
          gl.uniform1f(uSway, SWAY * ease);
          gl.uniform1f(uOpen, ease);
          gl.uniform1f(uTwist, (moving * TWIST_SPEED) % (Math.PI * 2));
          gl.uniform1f(uBreath, Math.sin(moving * BREATH_SPEED));
          gl.uniform2f(uPointer, pointer.x, pointer.pull);
          gl.uniform1f(uGrain, grainFrame * 17.0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };

        const shouldRun = () => !disposed && !reducedMotion && onScreen && !document.hidden;

        // The loop asks for no frame at all while it has no reason to draw
        const tick = (now: number) => {
          raf = 0;
          if (!shouldRun()) return;
          raf = requestAnimationFrame(tick);
          const elapsed = now - lastDraw;
          if (elapsed < 1000 / FPS - 1) return;
          lastDraw = now;
          // A long gap (a hidden tab, a slow frame) must not make the field jump
          const step = Math.min(elapsed, 100) / 1000;
          time += step * DRIFT_PER_SECOND;
          moving += step;
          // A cursor that has stopped lets go after a few seconds
          if (now - pointer.last > 3500) pointer.toPull = 0;
          const follow = 1 - Math.exp(-step * 4);
          pointer.x += (pointer.toX - pointer.x) * follow;
          pointer.pull += (pointer.toPull - pointer.pull) * (1 - Math.exp(-step * 2.2));
          grainFrame = (grainFrame + 1) % 240;
          render();
        };

        const sync = () => {
          if (shouldRun()) {
            if (!raf) {
              lastDraw = performance.now();
              raf = requestAnimationFrame(tick);
            }
          } else if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          }
        };

        // Keeps a still frame right when the hero, or its middle row, changes size
        const resizeObserver = new ResizeObserver(render);
        resizeObserver.observe(canvas);
        resizeObserver.observe(frameBox);
        landscape.addEventListener('change', render);

        live = { render, sync };
        render();
        canvas.dataset.live = 'true';
        sync();

        teardown = () => {
          live = null;
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
          resizeObserver.disconnect();
          landscape.removeEventListener('change', render);
          window.removeEventListener('pointermove', onPointer);
          delete canvas.dataset.live;
          gl.deleteBuffer(buffer);
          gl.deleteProgram(program);
          giveBack();
        };
      };

      whenLinked();
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      live?.sync();
    });
    observer.observe(canvas);

    const onVisibility = () => live?.sync();
    document.addEventListener('visibilitychange', onVisibility);

    // A lost context: stop, let the still image show, and rebuild if it comes back
    const onLost = (event: Event) => {
      event.preventDefault();
      if (raf) cancelAnimationFrame(raf);
      if (waiting) cancelAnimationFrame(waiting);
      raf = 0;
      waiting = 0;
      live = null;
      delete canvas.dataset.live;
    };
    const onRestored = () => {
      teardown = null;
      if (!disposed) setup();
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    // If this fails, the still image is what stays
    const cancelStart = whenSettled(stillRef.current, setup);

    return () => {
      disposed = true;
      cancelStart();
      if (waiting) cancelAnimationFrame(waiting);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      teardown?.();
    };
  }, [tone, pinned]);

  return (
    <>
      {/* Fills the hero */}
      <div className={styles.field} data-aura={tone} aria-hidden="true">
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
      {/* The hero's middle row: the still image, and whatever is set on the ribbon */}
      <div className={styles.band} data-tone={tone} style={FRAME_VARS}>
        <div ref={frameRef} className={styles.frame} aria-hidden="true">
          <picture>
            <source media="(orientation: portrait)" srcSet={STILLS[tone].portrait} />
            {/* The pre-sized file itself (tools/static-images.mjs), in the one width a soft gradient needs: next/image would ask for three times as much on a phone */}
            <img ref={stillRef} className={styles.still} src={STILLS[tone].landscape} alt="" decoding="async" fetchPriority="high" />
          </picture>
        </div>
        {children && <div className={styles.mark}>{children}</div>}
      </div>
    </>
  );
}
