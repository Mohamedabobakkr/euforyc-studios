# Security Scan Report

**Date:** 2026-12-05 12:00 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0
- Medium: 0 (was 17, all fixed via glob override)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — `validateSquarePath()` blocks `..`, `//`, `\\` and enforces safe character allowlist
2. API Auth: PASS — both `/api/sips/orders` and `/api/sips/update-order` use `authenticateBarista()` with HttpOnly session cookie
3. Webhook Signatures: PASS — HMAC-SHA256 verified with constant-time comparison; returns 500 when key missing (fail-closed)
4. Input Validation: PASS — orderId and fulfillmentUid validated against `/^[a-zA-Z0-9_-]+$/`; state transitions validated
5. Security Headers: PASS — HSTS (2yr + preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all configured
6. Image Hostnames: PASS — uses custom loader (`lib/imageLoader.ts`); no `hostname: '**'` wildcard
7. No Hardcoded Secrets: PASS — no sk-, pk_live_, or hardcoded passwords found in app/lib/components
8. No localStorage Credentials: PASS — no localStorage usage for passwords, tokens, secrets, or credentials
9. No Error Leaks: PASS — API routes return generic error messages; details only logged server-side; momence details gated behind `NODE_ENV === 'development'`
10. Safe Health Checks: PASS — no health check endpoints expose tokens or internal config

## Fixes Applied
- `0481274` fix(security): override glob to ^14.0.6 — resolves all 17 moderate vulnerabilities (GHSA-3g3m-2fjr-6pw4, GHSA-qxr8-q827-836c, GHSA-c6wh-w8c3-cv3g)

## Manual Action Required
- GitHub Dependabot still shows 2 moderate vulnerabilities — these should clear after Dependabot re-scans; dismiss manually if they persist and match the now-overridden glob advisories
- Build fails in CI due to missing `MOMENCE_API_TOKEN` env var (pre-existing config issue, not a security vulnerability)
