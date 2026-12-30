# Security Scan Report

**Date:** 2026-12-30 19:23 UTC
**Status:** CLEAN

## npm audit
- Critical: 0
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character regex
2. API Auth: PASS — both orders and update-order routes call authenticateBarista() with HttpOnly HMAC-signed session cookies
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/, state transitions whitelisted
5. Security Headers: PASS — HSTS (2yr, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader, no hostname wildcard configured
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — no sensitive data in localStorage
9. No Error Leaks: PASS — API routes return generic error messages; error.message/details logged server-side only (enquiry route reason never returned to client; momence details gated behind NODE_ENV=development)
10. Safe Health Checks: PASS — no health check endpoint exists to expose config

## Fixes Applied
- None needed

## Manual Action Required
- None
