# Security Scan Report

**Date:** 2026-12-23 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` in lib/square.ts blocks `..`, `//`, `\\`, and enforces a safe-character regex on the path portion
2. API Auth: PASS — both app/api/sips/orders/route.ts and app/api/sips/update-order/route.ts call `authenticateBarista()` (HMAC-signed HttpOnly session cookie derived from BARISTA_PASSWORD)
3. Webhook Signatures: PASS — app/api/sips/webhook/route.ts verifies HMAC-SHA256 signature and returns 500 (fail-closed) when SQUARE_WEBHOOK_SIGNATURE_KEY is missing
4. Input Validation: PASS — orderId and fulfillmentUid are regex-validated (`/^[a-zA-Z0-9_-]+$/`); state transitions are whitelisted; create-order validates items, lengths, and pickup time
5. Security Headers: PASS — HSTS (2-year, includeSubDomains, preload), CSP with tight directives, X-Frame-Options SAMEORIGIN, X-Content-Type-Options nosniff, Permissions-Policy, Referrer-Policy all set in next.config.js
6. Image Hostnames: PASS — no `hostname: '**'` wildcard; images use a custom loader with pre-built static files
7. No Hardcoded Secrets: PASS — only test passwords found in `__tests__/flash-sale.test.ts` (expected); all production secrets come from env vars
8. No localStorage Credentials: PASS — localStorage stores only an anonymous `euforyc_uid` (random UUID for analytics); no passwords, tokens, or session data
9. No Error Leaks: PASS — API routes return generic messages; `details` fields in Momence routes are gated behind `NODE_ENV === 'development'`; no stack traces exposed
10. Safe Health Checks: PASS — no health check endpoints exist; no internal config is exposed via any route

## Fixes Applied
- None needed (postcss-selector-parser override already bumped to ^7.1.8 in earlier scan today — `8781ad9`)

## Manual Action Required
- Build verification skipped: `npm run build` fails due to missing `MOMENCE_API_TOKEN` env var (pre-existing, not caused by security fix). Ensure all env vars are configured in deployment environment.
