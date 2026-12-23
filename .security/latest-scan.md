# Security Scan Report

**Date:** 2026-12-23 11:23 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0
- Medium: 1 (postcss-selector-parser ReDoS — fixed)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `../`, `//`, `\\` and enforces safe char regex
2. API Auth: PASS — both /api/sips/orders and /api/sips/update-order call authenticateBarista() and reject 401
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/; state transitions validated
5. Security Headers: PASS — HSTS (2yr+preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader used; no hostname wildcards
7. No Hardcoded Secrets: PASS — only test fixtures contain test values; no production secrets in source
8. No localStorage Credentials: PASS — only stores anonymous visitor UUID (euforyc_uid)
9. No Error Leaks: PASS — API responses return generic messages; details only in server-side console.error
10. Safe Health Checks: PASS — no health check endpoints expose tokens or config

## Fixes Applied
- `8781ad9` fix(security): update postcss-selector-parser override to ^7.1.8 — fixes GHSA-67xj-gfww-g738 (quadratic complexity ReDoS, moderate)

## Manual Action Required
- Build verification skipped: `npm run build` fails due to missing `MOMENCE_API_TOKEN` env var (pre-existing, not caused by security fix). Ensure all env vars are configured in deployment environment.
