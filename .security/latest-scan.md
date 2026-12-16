# Security Scan Report

**Date:** 2026-12-16 03:23 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0
- Medium: 0 (was 1, fixed)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `../`, `//`, `\\` and enforces `^\/[a-zA-Z0-9/_-]+$`
2. API Auth: PASS — orders and update-order routes call authenticateBarista() (HMAC-SHA256 signed HttpOnly cookie)
3. Webhook Signatures: PASS — fails closed when SQUARE_WEBHOOK_SIGNATURE_KEY missing (returns 500); verifies HMAC-SHA256 with constant-time comparison
4. Input Validation: PASS — orderId and fulfillmentUid validated with `/^[a-zA-Z0-9_-]+$/`; state transitions checked against whitelist
5. Security Headers: PASS — HSTS (63072000s, includeSubDomains, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — uses custom loader, no wildcard hostname
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/lib/components
8. No localStorage Credentials: PASS — only euforyc_uid (anonymous visitor ID) stored in localStorage
9. No Error Leaks: PASS — all API routes return generic error messages; details logged server-side only
10. Safe Health Checks: PASS — no health check endpoints exist to leak config

## Fixes Applied
- d8463c3 fix(security): update semver to fix ReDoS vulnerability (GHSA-rfgr-cjwv-66j6) — upgraded semver 6.3.1→6.3.2 and 7.8.5→7.8.6 across eslint/babel/jest deps

## Manual Action Required
- None
