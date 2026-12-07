# Security Scan Report

**Date:** 2026-12-07 03:30 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` in lib/square.ts blocks `..`, `//`, `\\` and enforces `^\/[a-zA-Z0-9/_-]+$` on the path portion
2. API Auth: PASS — `/api/sips/orders` and `/api/sips/update-order` both call `authenticateBarista()` (HttpOnly session cookie); reject 401 on failure
3. Webhook Signatures: PASS — `/api/sips/webhook` verifies HMAC-SHA256 with constant-time comparison; returns 500 when `SQUARE_WEBHOOK_SIGNATURE_KEY` is missing (fail-closed)
4. Input Validation: PASS — `update-order` validates orderId/fulfillmentUid with `^[a-zA-Z0-9_-]+$`; `create-order` sanitizes lengths and caps quantities; state transitions validated
5. Security Headers: PASS — HSTS (2-year, includeSubDomains, preload), CSP, X-Frame-Options (SAMEORIGIN), X-Content-Type-Options (nosniff), Referrer-Policy, Permissions-Policy all configured in next.config.js
6. Image Hostnames: PASS — no `hostname: '**'` wildcard; custom loader (`lib/imageLoader.ts`) with pre-sized static files
7. No Hardcoded Secrets: PASS — no `sk-`, `pk_live`, or hardcoded passwords found in app/, lib/, or components/
8. No localStorage Credentials: PASS — only `euforyc_uid` (anonymous visitor ID) in localStorage; no tokens, passwords, or secrets
9. No Error Leaks: PASS — all API routes return generic messages to clients; `error.details` gated behind `NODE_ENV === 'development'` in Momence routes; enquiry route logs internally but returns only "Enquiry could not be delivered"
10. Safe Health Checks: PASS — no health-check endpoints exist; no internal config or tokens exposed

## Fixes Applied
- None needed

## Manual Action Required
- None
