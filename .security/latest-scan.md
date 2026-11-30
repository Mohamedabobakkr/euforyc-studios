# Security Scan Report

**Date:** 2026-11-30 19:30 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character regex
2. API Auth: PASS — both orders and update-order routes call authenticateBarista() and reject with 401
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — orderId and fulfillmentUid validated against `/^[a-zA-Z0-9_-]+$/`; state transitions are allow-listed
5. Security Headers: PASS — HSTS (2-year, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used; no remotePatterns or hostname wildcards configured
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, or components/
8. No localStorage Credentials: PASS — localStorage stores only anonymous UUID (euforyc_uid), no credentials
9. No Error Leaks: PASS — all API routes return generic error messages; internal error details logged server-side only
10. Safe Health Checks: PASS — no health check endpoints exist that could expose tokens or config

## Fixes Applied
- None needed

## Manual Action Required
- None
