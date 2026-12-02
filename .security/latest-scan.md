# Security Scan Report

**Date:** 2026-12-02 06:15 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0 (was 1 — cross-spawn command injection, fixed)
- High: 0 (was 1 — minimatch ReDoS/memory/escape, fixed)
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character whitelist
2. API Auth: PASS — /api/sips/orders and /api/sips/update-order both call authenticateBarista() (HttpOnly HMAC-signed cookie)
3. Webhook Signatures: PASS — fails closed (500) when SQUARE_WEBHOOK_SIGNATURE_KEY missing; HMAC-SHA256 with constant-time comparison
4. Input Validation: PASS — orderId/fulfillmentUid validated with `/^[a-zA-Z0-9_-]+$/`; state transitions checked against whitelist
5. Security Headers: PASS — HSTS (2yr, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — uses custom image loader, no hostname wildcards in next.config.js
7. No Hardcoded Secrets: PASS — no sk-, pk_live, or hardcoded passwords found in app/, lib/, components/
8. No localStorage Credentials: PASS — only stores analytics UUID (euforyc_uid), no credentials or tokens
9. No Error Leaks: PASS — all API routes return generic error messages; internal details go to server-side console.error only
10. Safe Health Checks: PASS — no health check endpoints exist; no token/config exposure

## Fixes Applied
- `fcaca6e` fix(security): bump cross-spawn and minimatch overrides to fix vulnerabilities
  - cross-spawn 7.0.6 → 7.1.2 (critical: Windows command injection GHSA-ghv9-86vm-4v8m)
  - minimatch 11.0.5 → 11.0.10 (high: ReDoS GHSA-cf2h-pxjq-68xw, escape bypass GHSA-c859-jr93-m5j4, memory exhaustion GHSA-hqmv-qgp3-jx75)

## Manual Action Required
- Build verification could not complete in CI — MOMENCE_API_TOKEN env var is not set in this environment. The dependency changes are version-only overrides on dev transitive deps and do not affect runtime code. Verify the production build on Vercel deploys as usual.
