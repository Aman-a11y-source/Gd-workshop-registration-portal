# MNTC Graphic Design & UI/UX Workshop Portal

Official registration portal for the **Graphic Design & UI/UX Workshop** hosted by **Maths N Tech Club (MNTC), NIT Durgapur** (`mntcnitdgp.co.in`).

## Highlights
- **MNTC Club Theme**: Obsidian dark canvas (`#08070d`), electric cyan (`#00ffdf`), electric violet (`#7c3aed` / `#a78bfa`), **Space Grotesk** + **JetBrains Mono**, outlined cyan→violet `MNTC` SVG wordmark, math/tech glyphs, and animated Bezier pen-tool hero SVG.
- **Phone OTP Login Only**: Strictly mobile-number sign-in via **Firebase Phone Auth (SMS OTP)** verified server-side with `firebase-admin` — **Email** and **College** fields are intentionally removed.
- **QR Workshop Pass**: Each registered student receives a unique pass code (`MNTC-GD-XXXXX`), scannable QR ticket, print/save pass view, and ability to edit their registration after OTP login.
- **MongoDB Atlas Backend**: Single `mntc_gd_workshop.registrations` collection with unique indexes on `phone` and `regCode`.
- **Minimal Superuser Console (`/admin`)**: Protected with timing-safe credentials and signed HttpOnly JWT cookies — search/filter registrations, formula-safe CSV export, and delete entries with confirmation dialog.
- **Free Registration**: No payment/fee step.

## Environment Variables
Copy `.env.example` to `.env.local` (never commit `.env.local`) and fill in the same keys inside **Vercel → Project Settings → Environment Variables**:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | Atlas SRV connection string (`mongodb+srv://<user>:<password>@cluster0.djvfmic.mongodb.net/mntc_gd_workshop?retryWrites=true&w=majority`) |
| `MONGODB_DB_NAME` | Database name (default: `mntc_gd_workshop`) |
| `SESSION_SECRET` | Random secret ≥ 32 chars (`openssl rand -base64 32`) |
| `SUPERUSER_PHONE` | Admin login phone number (e.g. `+919876543210`) or ID |
| `SUPERUSER_PASSWORD` | Strong admin password |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web app API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `<project>.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase Web app ID |
| `FIREBASE_PROJECT_ID` | Firebase project ID (Admin SDK) |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account email |
| `FIREBASE_PRIVATE_KEY` | Firebase service account private key (preserve `\n` escapes) |

## Firebase Phone Auth Setup (Real SMS OTP)
1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Build → Authentication → Sign-in method → Phone**.
3. Under **Authentication → Settings → Authorized domains**, add your Vercel domain (e.g. `gd-workshop-registration-portal.vercel.app`) and `localhost`.
4. Register a **Web app** in Project Settings and copy the 4 `NEXT_PUBLIC_FIREBASE_*` values.
5. Under **Project Settings → Service accounts**, click **Generate new private key** and map `project_id`, `client_email`, and `private_key` to the 3 `FIREBASE_*` env vars.
6. *(Tip for testing without spending SMS quota)*: Add test phone numbers under **Phone → Phone numbers for testing** in Firebase Console. For live SMS in India, Firebase requires the **Blaze** (pay-as-you-go) plan.

## Local Development
```bash
npm install
npm run dev
```

## MongoDB Collection & Indexes
Collection: `mntc_gd_workshop.registrations`
- `{ phone: 1 }` (unique)
- `{ regCode: 1 }` (unique)
- `{ createdAt: -1 }`
- `{ year: 1, experience: 1, bringLaptop: 1 }`

Indexes are ensured automatically by `lib/mongodb.ts` on first connection.
