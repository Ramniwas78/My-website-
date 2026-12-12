# Al Bidoor Marble — Full-Stack Website

Official website for **Al Bidoor Marble Company** (Sinaw, Ash Sharqiyah, Sultanate of Oman) featuring:
- International luxury marble & granite frontend (`public/index.html`, `public/css/style.css`, `public/js/app.js`)
- White, black, grey, beige, and gold marble-inspired design palette
- Node.js + Express backend (`server.js`) with SQLite (`data.db`)
- Contact & WhatsApp enquiry integration (`+968 9627 2666` / `+968 7915 9463`) + Google Maps (Sinaw, Ash Sharqiyah, Oman)
- JWT-protected Admin Panel (`public/admin.html`) for Enquiries, Services, Gallery, Testimonials, and Password Change
- Static GitHub Pages fallback & `.github/workflows/pages.yml` deployment for `public/`

## Requirements
Node.js 18+ (22.x configured).

## Run Full-Stack Locally
```bash
npm install
npm start
```
Open:
- Website: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/admin`

## Default Admin
- Username: `admin`
- Password: `Admin@12345`

Change the default password using the Admin Panel after first login.

## GitHub Pages Deployment
- Recommended: In GitHub **Settings → Pages → Source**, select **GitHub Actions** (uses `.github/workflows/pages.yml` to publish `public/` cleanly).
- Alternatively, if **Deploy from a branch** (`main` / `/(root)`) is enabled, root `index.html` automatically redirects to `public/index.html`.
