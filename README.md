# PREXORA AUTHOR SUITE

A responsive Next.js 15 website prepared for deployment to Vercel. The design, sections, routes, navigation, image slots, language routing, contact form UI, and privacy page are included.

## Local setup

1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the values described below.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before deployment.

## Vercel deployment

1. Create a new Vercel project and import this project folder (or upload the ZIP to a Git provider and import it).
2. Framework preset: Next.js. Build command: `next build`. Install command: `npm install`.
3. Add the environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain. Update the canonical domain in `public/robots.txt` if it differs from `https://prexoraauthorsuite.com`.
5. Deploy.

## Contact form services

The contact form requires external credentials before it can accept submissions:

- **Cloudflare Turnstile:** create a widget for your production domain. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
- **Supabase:** create a project, run `supabase-schema.sql` in the SQL editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. The service role key is server-only and must never use a `NEXT_PUBLIC_` prefix.
- **Resend:** verify a sender domain and create an API key. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`. Until configured, the form will not be able to save submissions if Supabase or Turnstile is missing. The email notification is sent when Resend is configured.

The API validates fields server-side, checks Turnstile, ignores honeypot submissions, saves submissions to Supabase, and sends a notification through Resend. Keep database access restricted. Do not add a public insert policy to the submissions table.

## Languages and routes

- English: `/`
- French: `/fr`
- Spanish: `/es`
- German: `/de`
- Portuguese: `/pt`
- Italian: `/it`

Each language also has `/packages` and `/privacy` subroutes. Translation dictionaries are in `locales/en.json`, `locales/fr.json`, `locales/es.json`, `locales/de.json`, `locales/pt.json`, and `locales/it.json`, with locale selection and English fallback in `lib/i18n.ts`. The language selector stores the selected locale in local storage. First-time visitors are directed according to their browser language when it is one of the supported languages.

## Image replacement

All website image paths are centralized in `lib/images.ts`. Replace the WebP files in `public/images/` with your own optimised images while keeping the same filenames, or update the paths and alt text in that config file. The portrait currently shown is a temporary generated visual and should be replaced with Precious's own approved portrait before launch.

## Before launch

- Confirm the production domain and update `NEXT_PUBLIC_SITE_URL` and `public/robots.txt`.
- Add Turnstile site and secret keys.
- Connect Supabase and Resend, and test a real form submission end to end.
- Confirm the retention period and update the privacy policy to match the actual data-retention practice.
- Supply the real calendar link if a booking button is wanted. It is intentionally omitted for now.
- Supply the languages Precious can personally reply in if this should be stated on the site.
- Review the unanswered package FAQ entries. They are intentionally hidden until approved answers are provided.
- Replace the temporary portrait with the owner's own photo.
- Have a fluent speaker review all translated copy before publishing. Some secondary copy and FAQ answers currently fall back to English where no translated wording has been supplied.

No prices, testimonials, client names, performance claims, or WhatsApp elements have been added.
