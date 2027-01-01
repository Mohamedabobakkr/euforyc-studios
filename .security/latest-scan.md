# Security Scan Report

**Date:** 2027-01-01 03:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`, enforces leading `/` and safe-character regex
2. API Auth: PASS — orders and update-order routes call authenticateBarista() (HttpOnly cookie + HMAC-SHA256 signed token)
3. Webhook Signatures: PASS — SQUARE_WEBHOOK_SIGNATURE_KEY checked at top; missing key returns 500 (fail-closed); HMAC verified with constant-time comparison
4. Input Validation: PASS — orderId/fulfillmentUid validated against `/^[a-zA-Z0-9_-]+$/`; state transitions constrained; create-order validates items, lengths, dates, quantities
5. Security Headers: PASS — HSTS (2-year, includeSubDomains, preload), CSP, X-Frame-Options SAMEORIGIN, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy all set in next.config.js
6. Image Hostnames: PASS — uses custom loader (lib/imageLoader.ts), no remote hostname wildcards
7. No Hardcoded Secrets: PASS — no sk-/pk_live/AKIA/hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — only stores analytics UID (euforyc_uid), no tokens/passwords/secrets
9. No Error Leaks: PASS — all API routes return generic error messages; Resend error details only logged server-side; Momence error.details only in development mode
10. Safe Health Checks: PASS — no health check endpoints exist; no tokens or config exposed

## Fixes Applied
- None needed

## Manual Action Required
- None
