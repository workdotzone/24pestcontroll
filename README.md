## Local development

Use Node.js 20.9 or newer. Install dependencies and start the development server:

```bash
npm ci
npm run dev
```
//performance optimization
//checking for depoyment 
Open [http://localhost:3000](http://localhost:3000). Some public sections have curated fallback content when MongoDB is unavailable, but CMS-managed content, the admin panel, dynamic location pages, and lead storage require a working database connection.

Use the header theme toggle to switch the public site between its green brand theme and a white theme. The selection is saved in this browser and restored on the next visit.

## Required environment setup

Configure these server-only variables in the ignored `.env` file and in your hosting provider's environment settings:

- `MONGODB_URI`: a MongoDB connection strings for a database user with read/write access to the application database. In MongoDB Atlas, verify the database user's password and roles, add the app server's outbound IP to Network Access, and ensure the URI authenticates against the correct database. Percent-encode reserved characters in the username or password; use `authSource` if the user is defined in a different authentication database. Never commit or share the URI.
- `JWT_SECRET`: a private random secret of at least 32 bytes. Changing it invalidates existing admin sessions.
- `ADMIN_SETUP_KEY`: a separate private random secret of at least 32 bytes, used only for the first admin registration.

Generate two different secrets (run the command twice) and paste each output into the corresponding `.env` entry:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Optional integrations:

- `IMAGEKIT_PRIVATE_KEY`, `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY`, and `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT` enable admin image uploads. Keep the private key server-only.
- `GMAIL_USER` and `GMAIL_APP_PASSWORD` enable lead email notifications; use a Google app password, not the normal account password. `LEAD_EMAIL_TO` optionally overrides the recipient. Without mail settings, enquiries can still be saved to MongoDB.
- `NEXT_PUBLIC_SITE_URL` sets the canonical public origin (defaults to `https://24pestcontrol.com`). Set it to the real HTTPS production domain in production, not localhost or a preview URL.
- `NEXT_PUBLIC_GTM_ID=off` disables the default Google Tag Manager container. When enabled, the small loader waits for visitor engagement or 15 seconds before fetching GTM; visits that end sooner without interaction may not be recorded.

Restart `npm run dev` after changing `.env`. Do not paste environment values into issue trackers, chat, logs, or screenshots. If the site shows `bad auth : authentication failed`, fix the MongoDB username/password, percent-encoding, `authSource`, and Atlas Network Access settings; changing application code cannot repair invalid database credentials. Until the URI works, DB-backed forms/admin features are unavailable even though public fallback pages may render.

## Admin account setup

Before creating the first admin, set these server-only variables in `.env`:

- `JWT_SECRET`: a random secret with at least 32 characters. Keep it private; changing it invalidates existing sessions.
- `ADMIN_SETUP_KEY`: a separate random secret with at least 32 characters. It is required only for the one-time initial registration.

Generate each value separately with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Restart the app, open `/admin/login`, and create the first admin using the setup key, email, and a password of at least 12 characters. Registration closes as soon as the account is created. Complete this setup from a trusted device before making the site publicly accessible. After registration, the setup key can be removed; keep `JWT_SECRET` configured for login sessions.

Admin sessions use an HTTP-only cookie and expire after 12 hours. Admin APIs require a valid session, and repeated failed login attempts are temporarily rate-limited.

## Importing the starter services and FAQs

After MongoDB is connected and the first admin is registered, sign in at `/admin`, open **Services**, and select **Import defaults**. This creates the 21 starter service records, adds 12 FAQs to each new service, and adds any missing general FAQs. It is safe to run again: existing service records are not replaced, and only empty SEO fields are filled.

New starter services use `public/services/service-placeholder.svg`. Edit a service in Admin and replace the image URL or upload a real service photo; update its alt text to describe the actual image. The homepage displays the first 12 active services in ascending **Order**. Remaining active services stay available from `/services` and the service sitemap.

Reviews are not seeded with fictional customer feedback. Add only genuine reviews with permission in **Admin → Testimonials**.

## Verification checklist

Run the local checks before deployment:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

With the production server running, check:

```bash
curl.exe -i http://localhost:3000/
curl.exe -i http://localhost:3000/robots.txt
curl.exe -i http://localhost:3000/sitemap.xml
curl.exe -i http://localhost:3000/sitemaps/pages.xml
curl.exe -i http://localhost:3000/api/admin/leads
```

Expected: home returns `200`; robots and sitemap routes return `200` with valid text/XML; unauthenticated admin API requests return `401`. Also verify `/admin` redirects to `/admin/login`, an invalid login is rejected, registration is possible only once with the setup key, and a valid signed-in admin can read and modify content. Test invalid form values, duplicate slugs, expired sessions, missing optional email settings, and MongoDB being unavailable. For lead forms, confirm that a valid enquiry is persisted (and mailed if configured), while an invalid phone/name is rejected and a filled honeypot is not stored.

For SEO, inspect the rendered page source for a page-specific canonical, title, description, Open Graph metadata, and valid JSON-LD; confirm sitemap URLs use the live production hostname and exclude admin/private and redirected URLs. Validate structured data with Google's Rich Results Test and monitor indexing and sitemap processing in Search Console. Keep business name, address, phone, and service areas consistent with verified real-world listings. SEO configuration cannot guarantee rankings.

## 24 Pest Control domain launch

The canonical origin defaults to `https://24pestcontrol.com`. Add the domain in the hosting provider, configure the DNS records that provider specifies, and wait for HTTPS certificate provisioning. Configure `www.24pestcontrol.com` to redirect permanently to the apex domain. The live domain currently needs hosting/DNS to be connected before this project can serve it.

Set `NEXT_PUBLIC_SITE_URL=https://24pestcontrol.com` in every production build environment and redeploy after changing it. Then check `/`, `/robots.txt`, `/sitemap.xml`, and `/sitemaps/pages.xml`; confirm every canonical and sitemap URL uses `https://24pestcontrol.com`. Add the verified domain property to Google Search Console and submit `/sitemap.xml`.

The project retains existing contact and service-area details because no replacement NAP data was supplied. Verify the business name, phone, email, address, opening hours, and service areas against the real business and Google Business Profile before launch; update `lib/site.ts` and all matching business listings together.

This project uses `next/font` to self-host the Inter variable font, avoiding a runtime request to a third-party font service.

The header, footer, and organization schema use `public/logo-24pestcontrol.png`, a cache-busted copy of the supplied `public/logo.png`. When replacing the logo, copy the new asset over both files so browsers do not keep displaying an older optimized image.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
