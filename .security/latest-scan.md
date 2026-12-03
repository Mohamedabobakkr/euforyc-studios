# Security Scan Report

**Date:** 2026-12-03 03:30 UTC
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
4. Input Validation: PASS — orderId/fulfillmentUid validated with `/^[a-zA-Z0-9_-]+$/`; state transitions checked against whitelist
5. Security Headers: PASS — HSTS (2yr, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used; no remotePatterns or hostname wildcards configured
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — no credentials or tokens stored in localStorage
9. No Error Leaks: PASS — all API routes return generic error messages; internal details go to server-side console.error only
10. Safe Health Checks: PASS — no health check endpoints exist; no token/config exposure

## Fixes Applied
- None needed (cross-spawn ^7.1.0 and minimatch ^11.0.8 overrides already present from prior scan)

## Manual Action Required
- None
