# Security Scan Report

**Date:** 2026-12-06 11:25 UTC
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
8. No localStorage Credentials: PASS — no passwords, tokens, or secrets stored in localStorage
9. No Error Leaks: PASS — API routes return generic error messages; no `details: String(error)` or stack traces in responses
10. Safe Health Checks: PASS — no health check endpoints expose tokens or internal config

## Fixes Applied
- None needed — glob override (>=14.0.6) already applied by previous scan

## Manual Action Required
- None
