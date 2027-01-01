# Security Scan Report

**Date:** 2027-01-01 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`; regex allows only safe characters
2. API Auth: PASS — orders/route.ts and update-order/route.ts both call authenticateBarista() (HttpOnly cookie)
3. Webhook Signatures: PASS — HMAC-SHA256 verified; returns 500 when SQUARE_WEBHOOK_SIGNATURE_KEY is missing (fail-closed)
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/; create-order sanitizes all inputs
5. Security Headers: PASS — HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used, no hostname wildcard
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — localStorage stores only euforyc_uid (random UUID for analytics)
9. No Error Leaks: PASS — all API routes return generic messages to clients; error.details only in development mode
10. Safe Health Checks: PASS — no health check endpoints exist (N/A)

## Fixes Applied
- None needed

## Manual Action Required
- None
