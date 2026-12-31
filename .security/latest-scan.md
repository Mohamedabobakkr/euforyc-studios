# Security Scan Report

**Date:** 2026-12-31 11:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`; regex allows only safe chars
2. API Auth: PASS — orders and update-order routes use authenticateBarista() HttpOnly cookie check
3. Webhook Signatures: PASS — fails closed when SQUARE_WEBHOOK_SIGNATURE_KEY missing (500); HMAC-SHA256 verified with constant-time comparison
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/; state transitions checked; create-order caps quantities, item count, field lengths
5. Security Headers: PASS — HSTS (preload), X-Frame-Options, X-Content-Type-Options, CSP, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — no hostname wildcard; uses custom image loader
7. No Hardcoded Secrets: PASS — no sk-/pk_live/hardcoded passwords in app/lib/components (test file env stub excluded)
8. No localStorage Credentials: PASS — no passwords/tokens/secrets in localStorage
9. No Error Leaks: PASS — all API routes return generic error messages to clients; Momence routes gate `details` on NODE_ENV=development only
10. Safe Health Checks: PASS — no health check endpoints expose tokens or config

## Fixes Applied
- None needed — all checks pass, 0 npm vulnerabilities

## Manual Action Required
- None
