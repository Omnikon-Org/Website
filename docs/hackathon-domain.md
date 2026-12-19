# Hackathon Subdomain Consolidation Guide

Omnikon's hackathon portal was previously linked across two separate Vercel URLs (`omnikonhackathon.vercel.app` and `hackathon-website-sooty-delta.vercel.app`).

All website links now point to the single canonical URL:
**`https://hackathon.omnikonhub.com`**

## Manual Vercel & DNS Setup Steps

1. **In Vercel (Hackathon Project)**:
   - Open the Hackathon project dashboard on Vercel → **Settings** → **Domains**.
   - Add `hackathon.omnikonhub.com`.
2. **In Your DNS Provider (for `omnikonhub.com`)**:
   - Add a `CNAME` record:
     - **Name / Host**: `hackathon`
     - **Value / Target**: `cname.vercel-dns.com`
     - **TTL**: Auto / 300s
3. **Verify SSL & Redirects**:
   - Wait for Vercel to provision the TLS certificate for `hackathon.omnikonhub.com`.
   - Optionally redirect `omnikonhackathon.vercel.app` to `https://hackathon.omnikonhub.com`.
