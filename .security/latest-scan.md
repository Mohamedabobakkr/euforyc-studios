# Security Scan Report

**Date:** 2026-12-31 03:23 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0
- High: 0 (was 1 — js-yaml GHSA-2xrw-5p2q-h55j, fixed)
- Medium: 0 (was 19 — glob/minimatch/jest transitive deps, fixed)
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\`; regex allows only safe chars
2. API Auth: PASS — orders and update-order routes use authenticateBarista() HttpOnly cookie check
3. Webhook Signatures: PASS — fails closed when SQUARE_WEBHOOK_SIGNATURE_KEY missing (500); HMAC-SHA256 verified with constant-time comparison
4. Input Validation: PASS — orderId/fulfillmentUid validated with /^[a-zA-Z0-9_-]+$/; state transitions checked; create-order caps quantities, item count, field lengths
5. Security Headers: PASS — HSTS (preload), X-Frame-Options, X-Content-Type-Options, CSP, Referrer-Policy, Permissions-Policy all set
6. Image Hostnames: PASS — no hostname wildcard; uses custom image loader
7. No Hardcoded Secrets: PASS — no sk-/pk_live/hardcoded passwords found in app/lib/components
8. No localStorage Credentials: PASS — only euforyc_uid (anonymous UUID) in localStorage; no passwords/tokens/secrets
9. No Error Leaks: PASS — all API routes return generic error messages; server-side logging only
10. Safe Health Checks: PASS — no health check endpoints exist

## Fixes Applied
- `d706d2f` fix(security): resolve all 20 npm audit vulnerabilities
  - glob override ^14.0.6 -> ^15.0.14 (fixes GHSA-ph72-6qx5-m2gq, GHSA-w4g8-mp59-hhc3)
  - jest ^30.5.2 -> ^30.2.0 (avoids vulnerable transitive deps)
  - npm audit fix resolved js-yaml HIGH + minimatch/nonrecursive-glob-match moderates

## Manual Action Required
- None — all vulnerabilities resolved. npm audit reports 0 vulnerabilities.

## Notes
- Build verification (`npm run build`) fails in this CI environment due to missing MOMENCE_API_TOKEN env var — this is a pre-existing condition unrelated to our changes, confirmed by testing build before and after the fix.
