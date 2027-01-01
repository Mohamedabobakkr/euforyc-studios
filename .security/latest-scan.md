# Security Scan Report

**Date:** 2027-01-01 11:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`, and enforces safe character regex
2. API Auth: PASS — orders and update-order routes use authenticateBarista() with HMAC-signed HttpOnly cookie
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail closed)
4. Input Validation: PASS — orderId/fulfillmentUid validated against `/^[a-zA-Z0-9_-]+$/`; state transitions restricted
5. Security Headers: PASS — HSTS (2yr+preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used; no remotePatterns or `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — localStorage used only for anonymous tracking uid (euforyc_uid)
9. No Error Leaks: PASS — all API routes return generic errors; momence routes gate details behind NODE_ENV=development
10. Safe Health Checks: PASS — no health/status endpoints that expose tokens or config

## Fixes Applied
- None needed

## Manual Action Required
- None
