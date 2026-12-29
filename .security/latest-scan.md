# Security Scan Report

**Date:** 2026-12-29 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`, enforces `/[a-zA-Z0-9/_-]+` pattern
2. API Auth: PASS — orders and update-order routes call authenticateBarista() (HMAC-signed HttpOnly cookie); auth route uses constant-time password comparison with rate limiting
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; fails closed when SQUARE_WEBHOOK_SIGNATURE_KEY is missing (returns 500)
4. Input Validation: PASS — orderId/fulfillmentUid validated with `/^[a-zA-Z0-9_-]+$/`; state transitions whitelisted; create-order validates items, lengths, and pickup time
5. Security Headers: PASS — HSTS (2yr, includeSubDomains, preload), CSP, X-Frame-Options SAMEORIGIN, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — uses custom loader (lib/imageLoader.ts), no hostname wildcard `**` in next.config.js
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, or components/
8. No localStorage Credentials: PASS — only stores a random anonymous UID (euforyc_uid), no passwords/tokens/secrets
9. No Error Leaks: PASS — all API routes return generic error messages to clients; error.message used only in server-side console.error logs; momence error.details gated behind NODE_ENV=development
10. Safe Health Checks: PASS — no health/status endpoints; flash/state returns only phase and a boolean `ready` flag, never env var names or values

## Fixes Applied
- None needed

## Manual Action Required
- None
