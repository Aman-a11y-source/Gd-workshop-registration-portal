# MNTC Graphic Design & UI/UX Workshop Portal

Official registration portal for the **Graphic Design & UI/UX Workshop** hosted by **Maths N Tech Club (MNTC), NIT Durgapur** (`mntcnitdgp.co.in`).

## Highlights
- **MNTC Club Theme**: Obsidian dark canvas (`#08070d`), electric cyan (`#00ffdf`), electric violet (`#7c3aed` / `#a78bfa`), **Space Grotesk** + **JetBrains Mono**, outlined cyan→violet `MNTC` SVG wordmark, math/tech glyphs, and animated Bezier pen-tool hero SVG.
- **100% Free Phone + Password Auth**: Mobile-number-only registration and login with salted `crypto.scrypt` password hashing and signed HttpOnly JWT cookies — **no SMS fees, no Firebase, no Email, and no College fields**.
- **QR Workshop Pass**: Unique pass code (`MNTC-GD-XXXXX`), scannable QR ticket, print/save pass view, and profile editing after sign-in.
- **MongoDB Atlas Backend**: Single `mntc_gd_workshop.registrations` collection with unique indexes on `phone` and `regCode`.
- **Minimal Superuser Console (`/admin`)**: Protected with timing-safe credentials — search/filter registrations, formula-safe CSV export, and delete entries with confirmation dialog.
- **Free Registration**: No payment/fee step.

## Environment Variables
Only 5 variables are required (see `.env.example`):

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | Atlas SRV connection string |
| `MONGODB_DB_NAME` | Database name (default: `mntc_gd_workshop`) |
| `SESSION_SECRET` | Random secret ≥ 32 chars |
| `SUPERUSER_PHONE` | Admin login phone number or ID |
| `SUPERUSER_PASSWORD` | Strong admin password |

## Local Development
```bash
npm install
npm run dev
```
