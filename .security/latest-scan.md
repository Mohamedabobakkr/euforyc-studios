# Security Scan Report

**Date:** 2026-12-02 19:30 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character whitelist
2. API Auth: PASS — /api/sips/orders and /api/sips/update-order both call authenticateBarista() (HttpOnly HMAC-signed cookie)
3. Webhook Signatures: PASS — fails closed (500) when SQUARE_WEBHOOK_SIGNATURE_KEY missing; HMAC-SHA256 with constant-time comparison
4. Input Validation: PASS — orderId/fulfillmentUid validated with `/^[a-zA-Z0-9_-]+$/`; flash unlock validates body size, content-type, and password length; state transitions checked against whitelist
5. Security Headers: PASS — HSTS (2yr, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used; no remotePatterns or hostname wildcards configured
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — only stores analytics UUID (euforyc_uid), no credentials or tokens
9. No Error Leaks: PASS — all API routes return generic error messages; Momence detail leaks gated behind NODE_ENV=development; internal details go to server-side console.error only
10. Safe Health Checks: PASS — no health check endpoints exist; no token/config exposure

## Fixes Applied
- None needed

## Manual Action Required
- None
