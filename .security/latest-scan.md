# Security Scan Report

**Date:** 2026-12-17 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\`; enforces safe character regex; requires leading `/`
2. API Auth: PASS — `/api/sips/orders` and `/api/sips/update-order` both call `authenticateBarista()` (HttpOnly HMAC-SHA256 session cookie)
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — Order IDs validated with `^[a-zA-Z0-9_-]+$`; state transitions whitelisted; item counts capped; input lengths truncated
5. Security Headers: PASS — HSTS (2-year, preload), CSP (strict directives), X-Frame-Options (SAMEORIGIN), X-Content-Type-Options (nosniff), Referrer-Policy, Permissions-Policy
6. Image Hostnames: PASS — Uses custom image loader (`lib/imageLoader.ts`), no `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — No `sk-`, `pk_live`, or inline passwords found in `app/`, `lib/`, `components/`
8. No localStorage Credentials: PASS — Only `euforyc_uid` (analytics UUID) stored in localStorage
9. No Error Leaks: PASS — All API routes return generic messages; `err.message` in enquiry route used only for server-side logging; Momence `error.details` gated behind `NODE_ENV === 'development'`
10. Safe Health Checks: PASS — No health check endpoints exist

## Fixes Applied
- None needed

## Manual Action Required
- None
