# Security Scan Report

**Date:** 2027-01-02 03:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `../`, `//`, `\\` and enforces safe character regex
2. API Auth: PASS — orders/route.ts and update-order/route.ts both call authenticateBarista() (HttpOnly cookie session)
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; fails closed (500) when key missing
4. Input Validation: PASS — orderId/fulfillmentUid validated with regex; state transitions enforced; create-order caps lengths
5. Security Headers: PASS — HSTS (preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, poweredByHeader disabled
6. Image Hostnames: PASS — custom loader used, no remotePatterns or hostname wildcards
7. No Hardcoded Secrets: PASS — no sk-, pk_live, sk_live, sk_test, pk_test or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — no localStorage usage for passwords, tokens, secrets or credentials
9. No Error Leaks: PASS — all API routes return generic error messages; Momence routes include details only in development mode
10. Safe Health Checks: PASS — no health endpoints expose tokens or internal config; flash/state returns only a boolean ready flag

## Fixes Applied
- None needed

## Manual Action Required
- None
