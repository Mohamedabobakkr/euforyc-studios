# Security Scan Report

**Date:** 2026-12-23 03:23 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0
- Medium: 0 (was 1 — fixed)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\`; enforces safe character regex; requires leading `/`
2. API Auth: PASS — `/api/sips/orders` and `/api/sips/update-order` both call `authenticateBarista()` (HttpOnly HMAC-SHA256 session cookie)
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — Order IDs validated with `^[a-zA-Z0-9_-]+$`; state transitions whitelisted
5. Security Headers: PASS — HSTS (2-year, preload), CSP (strict directives), X-Frame-Options (SAMEORIGIN), X-Content-Type-Options (nosniff), Referrer-Policy, Permissions-Policy
6. Image Hostnames: PASS — Uses custom image loader (`lib/imageLoader.ts`), no `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — No `sk-`, `pk_live`, or inline passwords found in `app/`, `lib/`, `components/`
8. No localStorage Credentials: PASS — No credential storage in localStorage
9. No Error Leaks: PASS — All API routes return generic messages; internal details only in server-side console.error
10. Safe Health Checks: PASS — No health check endpoints expose tokens or internal config

## Fixes Applied
- `c48c4ed` fix(security): update postcss-selector-parser to fix ReDoS vulnerability (GHSA-67xj-gfww-g738, CVSS 5.9) — updated from 7.1.6 to patched version via tailwindcss dependency tree

## Manual Action Required
- Build verification skipped: `npm run build` fails due to missing `MOMENCE_API_TOKEN` env var (pre-existing, not caused by security fix). Ensure all env vars are configured in deployment environment.
