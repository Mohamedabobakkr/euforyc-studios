# Security Scan Report

**Date:** 2026-12-17 11:23 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0
- Medium: 1 (fixed)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`, and enforces safe character allowlist
2. API Auth: PASS — orders and update-order routes use authenticateBarista() with HMAC-signed HttpOnly session cookies
3. Webhook Signatures: PASS — HMAC-SHA256 verification with constant-time comparison; fails closed when key missing (returns 500)
4. Input Validation: PASS — orderId and fulfillmentUid validated against `/^[a-zA-Z0-9_-]+$/`; state transitions constrained
5. Security Headers: PASS — HSTS (2yr, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used, no `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — no sk-, pk_live, AKIA, or hardcoded passwords found in app/lib/components
8. No localStorage Credentials: PASS — no tokens/passwords/secrets stored in localStorage
9. No Error Leaks: PASS — error details gated behind `NODE_ENV === 'development'`; API routes return generic messages
10. Safe Health Checks: PASS — no health check endpoints expose tokens or internal config

## Fixes Applied
- `e827f11` fix(security): bump semver to fix ReDoS vulnerability (GHSA-rfgr-cjwv-66j6) — semver 6.3.1 → 6.3.2 and 7.8.5 → 7.8.6

## Manual Action Required
- None
