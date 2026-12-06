# TAGVEDA ENTERPRISES — Corporate Website

Official web platform for **TAGVEDA ENTERPRISES** (IT & ITES Sole Proprietorship, Navi Mumbai, Maharashtra, India).

- **Official Domain:** `https://tagveda.com` (with HTTP 308 permanent redirect from `https://www.tagveda.com`)
- **Stack:** Next.js (App Router), TypeScript (`strict: true`), Tailwind CSS, `lucide-react`, `framer-motion`, `nodemailer`

---

## 1. Local Development Setup

### Prerequisites
- Node.js 20+ (tested on Node v24)
- npm 10+

### Install & Run
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

### Replacing Brand Logo Assets
Placeholder handshake assets are placed at:
- `public/logo.png`
- `public/favicon.ico`

Overwrite both files directly with your original TAGVEDA ENTERPRISES handshake artwork using the exact same filenames.

---

## 2. Contact Form SMTP Configuration

The `/contact` enquiry form submits to `POST /api/contact` (`src/app/api/contact/route.ts`), which reads credentials strictly from server-side environment variables:

```env
NEXT_PUBLIC_SITE_URL=https://tagveda.com
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
CONTACT_RECEIVER_EMAIL=tagvedaenterprises@gmail.com
```

Until `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECEIVER_EMAIL` are configured in `.env.local` (or your production hosting environment), `/api/contact` returns HTTP `503` (`status: "not_configured"`), and the UI transparently informs the visitor while providing a pre-filled `mailto:tagvedaenterprises@gmail.com` fallback button.

---

## 3. Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## 4. Deploying & Configuring `tagveda.com` on Vercel

1. **Import Repository:** Push this project to GitHub/GitLab/Bitbucket and import it into Vercel (`Framework Preset: Next.js`).
2. **Set Environment Variables:** In **Project Settings -> Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL=https://tagveda.com`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`
3. **Add Primary Domain (`tagveda.com`):**
   - Go to **Project Settings -> Domains** and add `tagveda.com`.
   - At your DNS registrar, configure the **A record** for `@` (apex) pointing to Vercel's apex IP (`76.76.21.21`, or the exact IP shown in your Vercel Domains dashboard).
4. **Add `www.tagveda.com` Redirect:**
   - In **Project Settings -> Domains**, add `www.tagveda.com` and configure it to redirect to `tagveda.com` (`308 Permanent Redirect`), matching the `next.config.ts` host redirect rule.
   - At your DNS registrar, add a **CNAME record** for `www` pointing to `cname.vercel-dns.com` (or the exact CNAME value shown in Vercel).
5. **Verify SSL & Canonical Routing:** Once DNS propagates, Vercel automatically provisions TLS certificates for both `tagveda.com` and `www.tagveda.com`. Confirm `https://www.tagveda.com` returns `308` to `https://tagveda.com`, and verify `/sitemap.xml` and `/robots.txt` resolve at `https://tagveda.com`.
