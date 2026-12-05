# Security Scan Report

**Date:** 2026-12-05 21:00 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\` and enforces safe character allowlist
2. API Auth: PASS — both `/api/sips/orders` and `/api/sips/update-order` use `authenticateBarista()` with HttpOnly session cookie
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — orderId and fulfillmentUid validated against `/^[a-zA-Z0-9_-]+$/`; state transitions validated
5. Security Headers: PASS — HSTS (2yr + preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all configured
6. Image Hostnames: PASS — uses custom loader (`lib/imageLoader.ts`); no `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — no sk-, pk_live_, or hardcoded passwords found in app/lib/components
8. No localStorage Credentials: PASS — localStorage only stores `euforyc_uid` (random analytics ID), no credentials
9. No Error Leaks: PASS — API routes return generic error messages; details only logged server-side; momence details gated behind `NODE_ENV === 'development'`
10. Safe Health Checks: PASS — no health check endpoints expose tokens or internal config

## Fixes Applied
- None needed

## Manual Action Required
- None
