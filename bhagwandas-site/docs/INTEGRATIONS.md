# Cloudflare Pages integrations

The frontend stays a static export. CMS content is resolved at build time. Email uses one Cloudflare Pages Function; a Next.js server or paid hosting plan is not required for this architecture. Provider quotas still apply.

## Contact delivery

The bilingual project inquiry drawer uses React Hook Form and Zod. Name, phone and message are required; email, area, budget and location are optional. A phone-led enquiry without an email omits the provider reply-to field. `functions/api/contact.ts` handles POST requests to `/api/contact`; `public/_routes.json` restricts Functions routing to that endpoint so static traffic stays static.

To enable sending:

1. Create a Resend account and verify a domain you own using the [official domain guide](https://resend.com/docs/dashboard/domains/introduction). The existing Gmail address can receive enquiries; it cannot act as a verified Resend sending domain.
2. In Cloudflare Pages **Settings → Variables and Secrets**, add the secret `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` using that verified sender (for example `Website <enquiries@your-verified-domain.example>`). These are runtime values. Do not use `NEXT_PUBLIC_` or commit keys.
3. Optionally set `CONTACT_TO_EMAIL`; the default is `krishdodiya0212@gmail.com`. Only server configuration can change the recipient.
4. Redeploy through the Git-connected Pages project. Cloudflare discovers `functions/` alongside the application root. Uploading only `out/` does not include the Function.
5. Send one real enquiry yourself to verify receipt after configuring the provider.

Without valid provider configuration, the Function returns503. The form keeps the enquiry and offers an explicit email-draft link. Success appears only after Resend accepts the message; provider acceptance is not proof of inbox delivery.

### Setup check without sending email

Run `npm run check:contact` to check local environment variables (or an ignored `.dev.vars` file). It reports only missing/invalid setting names, never secret values, and exits with code 1 until the syntax is valid. This is an offline configuration check: it cannot verify a Resend account, domain DNS, Cloudflare dashboard values or inbox delivery. Keep keys out of terminal command arguments and screenshots.

After adding the runtime secrets in Cloudflare, redeploy and submit one genuine enquiry yourself. Confirm the actual inbox receives it, check that an enquiry without an optional email still arrives, and test the preserved email draft when delivery is unavailable. Provider setup is deliberately pending until the owner creates the account and supplies the verified sender.

Server checks include a 12KiB streamed body cap, origin/content-type checks, shared validation, a honeypot, server-owned recipient, timeout and idempotency. The bounded rate guard is per isolate, not a distributed anti-abuse guarantee. Add Cloudflare rate limiting or Turnstile for a public deployment that attracts spam.

## Local testing

`npm run dev` and a plain static server do not execute Cloudflare Pages Functions. They still demonstrate validation and the email-draft fallback. To test the real Function locally, install the official Wrangler CLI, copy `.dev.vars.example` to ignored `.dev.vars`, build, then run `npx wrangler pages dev out`. Use test provider mocks for automated checks; the test suite never sends email.

See [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) and [environment variables and secrets](https://developers.cloudflare.com/pages/functions/bindings/#environment-variables).

## WhatsApp

Set `siteConfig.contact.whatsappNumber` to the verified business number with its country code. The action opens WhatsApp with the visitor's current brief encoded in the URL; it does not send automatically. With no valid number, the action is disabled and a bilingual explanation is shown.

## CMS

See [Sanity setup](../cms/sanity/README.md). Optional build variables are `SANITY_PROJECT_ID` and `SANITY_DATASET`. The bundled content remains available without them.
