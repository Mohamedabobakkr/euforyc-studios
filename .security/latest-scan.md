# Security Scan Report

**Date:** 2026-12-01 11:30 UTC
**Status:** FIXES_APPLIED

## npm audit
- Critical: 0 (was 1 — fixed)
- High: 0
- Medium: 0
- Low: 0

## Code Security Checks
1. SSRF Protection: PASS — validateSquarePath() blocks `..`, `//`, `\\` and enforces safe character whitelist
2. API Auth: PASS — orders and update-order routes validate HttpOnly session cookie via authenticateBarista()
3. Webhook Signatures: PASS — HMAC-SHA256 with constant-time comparison; fails closed (500) when key missing
4. Input Validation: PASS — order IDs validated against `/^[a-zA-Z0-9_-]+$/`; quantities capped at 99; lengths sliced
5. Security Headers: PASS — HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy all present
6. Image Hostnames: PASS — no `hostname: '**'` wildcard; uses custom image loader
7. No Hardcoded Secrets: PASS — no `sk-`, `pk_live`, `sk_live`, or hardcoded passwords found in app/lib/components
8. No localStorage Credentials: PASS — no credential storage in localStorage
9. No Error Leaks: PASS — all API responses return generic error messages; error.details only exposed in NODE_ENV=development
10. Safe Health Checks: PASS — no health endpoints; flash/state returns only boolean `ready` flag, never env var names/values

## Fixes Applied
- `1c63461` fix(security): update cross-spawn 7.0.6 → 7.1.2 (GHSA-ghv9-86vm-4v8m) — critical command injection in transitive dev dependency (eslint, jest → cross-spawn). Fixed via npm audit fix; only package-lock.json changed.

## Manual Action Required
- None
