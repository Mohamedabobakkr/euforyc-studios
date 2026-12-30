# Security Scan Report

**Date:** 2026-12-30 03:23 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0
- Medium: 0 (was 1 — fixed)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character regex
2. API Auth: PASS — both orders and update-order routes call authenticateBarista() with HttpOnly HMAC-signed session cookies
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/, state transitions whitelisted
5. Security Headers: PASS — HSTS (2yr, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — custom loader, no hostname wildcard configured
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — localStorage stores only euforyc_uid (anonymous random ID)
9. No Error Leaks: PASS — API routes return generic error messages; details logged server-side only
10. Safe Health Checks: PASS — no health check endpoint exists to expose config

## Fixes Applied
- 3577db0 fix(security): upgrade minimatch override to ^11.0.25 (CVE fix) — resolved 1 moderate vulnerability in minimatch 11.0.0-11.0.24

## Manual Action Required
- Build fails in CI due to missing MOMENCE_API_TOKEN env var — this is an environment configuration issue, not a security vulnerability. Ensure the token is set in Vercel/deployment environment.
