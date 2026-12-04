# Security Scan Report

**Date:** 2026-12-04 03:30 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\` and enforces safe character whitelist
2. API Auth: PASS — `/api/sips/orders` and `/api/sips/update-order` both call `authenticateBarista()` (HttpOnly cookie)
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — Order IDs validated against `/^[a-zA-Z0-9_-]+$/`; fulfillment state transitions whitelisted
5. Security Headers: PASS — HSTS (2yr + preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all present
6. Image Hostnames: PASS — Custom loader used (`lib/imageLoader.ts`); no `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — Only match was a test fixture (`__tests__/flash-sale.test.ts`)
8. No localStorage Credentials: PASS — localStorage used only for anonymous visitor UID (`euforyc_uid`)
9. No Error Leaks: PASS — All API routes return generic messages; `error.details` only in `NODE_ENV === 'development'`
10. Safe Health Checks: PASS — No health check endpoints exist; no internal config exposed

## Fixes Applied
- None needed

## Manual Action Required
- None
