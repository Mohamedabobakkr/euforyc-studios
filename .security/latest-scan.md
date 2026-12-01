# Security Scan Report

**Date:** 2026-12-01 03:30 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character regex
2. API Auth: PASS — orders and update-order routes use authenticateBarista() with HMAC-signed HttpOnly session cookies
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; fails closed when key missing (returns 500)
4. Input Validation: PASS — orderId and fulfillmentUid validated against /^[a-zA-Z0-9_-]+$/; flash unlock validates body size, content-type, and password length
5. Security Headers: PASS — HSTS (2-year, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used; no remotePatterns or hostname wildcards configured
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, or components/
8. No localStorage Credentials: PASS — localStorage stores only anonymous UUID (euforyc_uid), no credentials
9. No Error Leaks: PASS — all API routes return generic error messages; Momence details only in development mode
10. Safe Health Checks: PASS — no health check endpoints that could expose tokens or config

## New Code Review: Flash Sale (added since last scan)
- lib/flash-sale.ts: Proper `server-only` import, constant-time password comparison via SHA-256 + timingSafeEqual, HMAC-signed HttpOnly cookies, rate limiting (20/15min per IP), body size cap (1KB), same-origin check, fail-closed config validation
- app/api/flash/unlock/route.ts: Generic refusal with fixed delay, no error details leaked, rate limiting applied before any logic
- app/api/flash/state/route.ts: Phase determined server-side, codes only returned when entitled, no logging of secrets
- tools/check-flash-secrets.mjs: Build-time verification that secrets don't leak into client bundles

## Fixes Applied
- None needed

## Manual Action Required
- None
