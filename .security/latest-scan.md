# Security Scan Report

**Date:** 2026-12-27 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` in lib/square.ts blocks `..`, `//`, `\\`, and enforces a safe-character regex on the path portion
2. API Auth: PASS — both app/api/sips/orders/route.ts and app/api/sips/update-order/route.ts call `authenticateBarista()` (HMAC-signed HttpOnly session cookie derived from BARISTA_PASSWORD); auth route uses constant-time password comparison with rate limiting
3. Webhook Signatures: PASS — app/api/sips/webhook/route.ts verifies HMAC-SHA256 signature with constant-time comparison; returns 500 (fail-closed) when SQUARE_WEBHOOK_SIGNATURE_KEY is missing
4. Input Validation: PASS — orderId and fulfillmentUid are regex-validated (`/^[a-zA-Z0-9_-]+$/`); state transitions are whitelisted; enquiry form validated with Zod schema; create-order caps items at 50 and string lengths
5. Security Headers: PASS — HSTS (2-year, includeSubDomains, preload), CSP with tight directives, X-Frame-Options SAMEORIGIN, X-Content-Type-Options nosniff, Permissions-Policy, Referrer-Policy all set in next.config.js
6. Image Hostnames: PASS — no `hostname: '**'` wildcard; images use a custom loader with pre-built static files
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, or components/; all production secrets come from env vars
8. No localStorage Credentials: PASS — no localStorage usage for passwords, tokens, secrets, or credentials found; all session auth uses HttpOnly cookies
9. No Error Leaks: PASS — API routes return generic messages to clients; internal error details (e.g. enquiry route err.message) logged server-side only, never in response body
10. Safe Health Checks: PASS — no health check endpoints exist; no internal config is exposed via any route

## Fixes Applied
- None needed

## Manual Action Required
- None
