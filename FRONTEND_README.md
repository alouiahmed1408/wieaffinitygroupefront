# Frontend archive

This archive contains three separate Angular applications:

- `clubwie-public` — public website
- `clubwie-member` — member website
- `clubwie-admin` — admin dashboard website

Each app includes source files, configuration, public assets, and the prebuilt `dist` output from the verification build.

## Verified in the packaging environment

`npm run build` completed successfully for all three apps:

- `clubwie-public` → `dist/clubwie-public`
- `clubwie-member` → `dist/clubwie-member`
- `clubwie-admin` → `dist/clubwie-admin`

No browser end-to-end flow or deployment was executed.

## Local run

Use three separate PowerShell terminals. If `node_modules` is not included in your extracted copy, run `npm install` once inside each app first.

```powershell
# Terminal 1
cd clubwie-public
npm install
npm start -- --port 4200

# Terminal 2
cd clubwie-member
npm install
npm start -- --port 4201

# Terminal 3
cd clubwie-admin
npm install
npm start -- --port 4202
```

Local URLs:

- Public: http://localhost:4200
- Member: http://localhost:4201
- Admin: http://localhost:4202
- Backend: http://localhost:8080

## Deployment

Each app is a separate Netlify site:

- Build command: `npm run build`
- Publish directory, verified from the generated build output:
  - `dist/clubwie-public/browser`
  - `dist/clubwie-member/browser`
  - `dist/clubwie-admin/browser`

Before deployment, update each app's `src/app/config.ts`:

- `API` → Render backend URL
- `MEMBER_APP_URL`, `ADMIN_APP_URL`, `PUBLIC_APP_URL` → deployed frontend URLs

## Design and access decisions

- WIE logo kept.
- Purple `#6f2484` kept as an accent and primary action color.
- Base palette changed to pastel Digi Cutie colors with retro desktop-window cards and pixel-style controls.
- Public site contains a bureau/contact page and explains the yearly-changing roles.
- Admin dashboard can change member roles because roles change by mandate year.
- Member site shows the member's own role and has a bureau/contact page.
- No `SUPER_ADMIN` role was added.
