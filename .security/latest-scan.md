# Security Scan Report

**Date:** 2026-12-31 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\`; enforces `/[a-zA-Z0-9/_-]+` path pattern
2. API Auth: PASS — orders and update-order routes validate HttpOnly HMAC-SHA256 session cookie via `authenticateBarista()`
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; fails closed (500) when key missing
4. Input Validation: PASS — orderId/fulfillmentUid validated with `[a-zA-Z0-9_-]+`; create-order sanitizes lengths; flash-sale caps body/password size
5. Security Headers: PASS — HSTS (63072000s, includeSubDomains, preload), CSP, X-Frame-Options (SAMEORIGIN), X-Content-Type-Options (nosniff), Referrer-Policy, Permissions-Policy; poweredByHeader disabled
6. Image Hostnames: PASS — custom loader, no hostname wildcards
7. No Hardcoded Secrets: PASS — all tokens/keys from env vars; test files use clearly labelled fakes
8. No localStorage Credentials: PASS — only stores anonymous visitor UUID (`euforyc_uid`) and AI referral source
9. No Error Leaks: PASS — all API routes return generic messages; Momence details only in development mode; enquiry route logs internally but returns "Enquiry could not be delivered"
10. Safe Health Checks: PASS — no health endpoints exposing tokens or config

## Fixes Applied
- None needed

## Manual Action Required
- None
