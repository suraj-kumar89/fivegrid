# Fivegrids Technologies website

Next.js (App Router, TypeScript) site for fivegrids.tech.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the lead settings
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploys as is to Vercel (recommended), Netlify or any Node host. Add the same environment variables in the host's settings.

## Lead form

- The "Free project plan" form posts to `/api/lead` (`app/api/lead/route.ts`).
- The server checks the details, drops spam from the hidden honeypot field, and delivers the lead.
- On success the visitor is sent to `/thank-you`, which greets them by first name and is hidden from search engines.
- Every lead carries UTM source, medium, campaign, term and content, gclid, fbclid, referrer and landing page.
- On submit the page pushes `generate_lead` to `dataLayer` (Google Tag Manager or GA4) and fires the Meta `Lead` event when the pixel is installed. `/thank-you` can also be used as a page view conversion.

### Where leads go (set at least one in `.env.local`)

| Variable | What it does |
| --- | --- |
| `LEAD_TO_EMAIL` | Inbox for leads. Without Resend, emails go through FormSubmit: the first lead sends a one time confirmation email to this inbox, click it once. |
| `RESEND_API_KEY`, `LEAD_FROM_EMAIL` | Sends lead emails through Resend instead (verify fivegrids.tech at resend.com first). |
| `LEAD_WEBHOOK_URL` | Also posts every lead as JSON to a webhook: Google Sheets (Apps Script), Zapier, Make or a CRM. |

If nothing is set, the form shows "please try again" and nothing is lost silently.

## Structure

- `app/page.tsx` home page, built from sections in `components/home/` (all content renders on the server, so search engines can read it).
- `app/thank-you/page.tsx` thank you page.
- `components/SiteEffects.tsx` + `lib/site.js` page behaviour: 3D hero (three.js), live demos, project planner, form handling, scroll effects.
- `app/globals.css` all styles. Fonts (Sora, Inter, JetBrains Mono) are self hosted in `app/fonts/`.
- `app/robots.ts`, `app/sitemap.ts`, `app/icon.png`, `app/apple-icon.png`, `public/og-image.jpg` for SEO and sharing.

To change copy, edit the matching file in `components/home/`.
