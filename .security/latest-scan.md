# Security Scan Report

**Date:** 2026-12-11 03:30 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`; regex allows only safe chars; base URL hardcoded to connect.squareup.com
2. API Auth: PASS — orders/route.ts and update-order/route.ts both call authenticateBarista() and reject 401 on failure
3. Webhook Signatures: PASS — fails closed (500) when SQUARE_WEBHOOK_SIGNATURE_KEY missing; HMAC-SHA256 verified with constant-time comparison
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/; create-order caps lengths and item counts
5. Security Headers: PASS — HSTS (63072000s, preload), CSP, X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff, Permissions-Policy, Referrer-Policy, poweredByHeader: false
6. Image Hostnames: PASS — custom image loader with no remote patterns; no hostname wildcard
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords in app/, lib/, components/; all secrets from env vars
8. No localStorage Credentials: PASS — localStorage only stores euforyc_uid (random anonymous visitor ID)
9. No Error Leaks: PASS — all API responses use generic messages; error.message/details used only in server-side console.error; Momence error.details only in NODE_ENV=development
10. Safe Health Checks: PASS — no health check endpoints; no API route exposes tokens or internal config

## Fixes Applied
- None needed

## Manual Action Required
- None
