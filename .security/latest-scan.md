# Security Scan Report

**Date:** 2026-12-24 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\`; enforces safe-character regex; base URL hardcoded to Square API
2. API Auth: PASS — `/orders` and `/update-order` both validate HttpOnly session via `authenticateBarista()` (HMAC-signed cookie)
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; fails closed (500) when key missing
4. Input Validation: PASS — orderId/fulfillmentUid regex-validated; create-order caps lengths and item count; state transitions whitelisted
5. Security Headers: PASS — HSTS (2-year, preload), CSP, X-Frame-Options SAMEORIGIN, X-Content-Type-Options nosniff, Permissions-Policy, Referrer-Policy; poweredByHeader disabled
6. Image Hostnames: PASS — custom loader with pre-built static files; no `remotePatterns` or `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — all production secrets from env vars; only fake test passwords in `__tests__/flash-sale.test.ts`
8. No localStorage Credentials: PASS — no localStorage usage for passwords, tokens, or secrets
9. No Error Leaks: PASS — all API routes return generic messages; Momence `details` gated behind `NODE_ENV === 'development'`; no stack traces exposed
10. Safe Health Checks: PASS — no health check endpoints exist; no internal config exposed

## Fixes Applied
- None needed

## Manual Action Required
- None
