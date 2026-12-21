# Security Scan Report

**Date:** 2026-12-21 03:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\` and allowlists safe characters via regex
2. API Auth: PASS — Both orders and update-order routes call `authenticateBarista()` and return 401 on failure
3. Webhook Signatures: PASS — Fails closed when `SQUARE_WEBHOOK_SIGNATURE_KEY` missing (returns 500); uses HMAC-SHA256 with constant-time comparison
4. Input Validation: PASS — Order IDs and fulfillment UIDs validated against `/^[a-zA-Z0-9_-]+$/`
5. Security Headers: PASS — HSTS, CSP, X-Frame-Options, X-Content-Type-Options all present; `poweredByHeader: false`
6. Image Hostnames: PASS — No `hostname: '**'` wildcard; uses custom image loader with no remotePatterns
7. No Hardcoded Secrets: PASS — No `sk-`, `pk_live`, or hardcoded passwords found; `.env` files gitignored
8. No localStorage Credentials: PASS — Only stores anonymous visitor UUID (`euforyc_uid`), no credentials
9. No Error Leaks: PASS — `details` fields gated behind `NODE_ENV === 'development'`; production returns generic messages
10. Safe Health Checks: PASS — No health/status/ping endpoints exposing internal config

## Fixes Applied
- None needed

## Manual Action Required
- None
