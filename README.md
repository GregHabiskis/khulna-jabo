# Khulna Jabo

A single-page landing site for **Khulna Jabo**, a motorbike taxi service in
Khulna, Bangladesh. Visitors can see how the service works, check sample
fares, browse covered areas, and request a ride.

![Preview](preview.png)

Built with Next.js App Router, TypeScript, Tailwind CSS v4, HeroUI v3, and
lucide-react.

- Static pages, plus one Netlify Function that sends a Telegram notification on each form submission.
- No admin, auth, database, CMS, page editor, state libraries, form libraries, or UI libraries other than HeroUI v3. The only server-side code is `netlify/functions/submission-created.ts`.

## Requirements

- Node.js 22
- pnpm

## Local development

```fish
pnpm install
pnpm dev
```

Open http://localhost:3000.

Other scripts:

```fish
pnpm lint
pnpm build
pnpm start
```

## Editing content

Nearly everything visitors read lives in one file:

```text
src/config/site.ts
```

That file holds the brand name, tagline, description, site URL, phone number,
WhatsApp link, service areas, and fare numbers. Change a value there
and it updates everywhere it is used — navbar, hero, fares table, coverage
list, footer, metadata, and structured data.

**Before launch:** the phone number and WhatsApp link are the real ones, but
the fares are sample launch numbers. Replace them in `src/config/site.ts`
with the live values. `url` is set to the Netlify production URL; change it if
you connect a custom domain.

### Colours and shape

The visual system is defined once in `src/app/globals.css` using HeroUI theme
variables.

- `--brand-accent` recolours the whole page (buttons, links, chips, focus ring,
  selection, icons).
- `--radius` controls the corner scale. Cards intentionally use a larger
  multiple of it.
- Border, surface, field, and shadow tokens sit in the same `:root` block.

There is no dark mode and no theme toggle, by design.

HeroUI's stylesheet is imported component by component at the top of
`globals.css` to keep the CSS small. If you add a new HeroUI component, add its
component CSS import there too (for example
`@import "@heroui/styles/components/badge.css" layer(components);`).

### Copy

Section copy lives in each file under `src/components/sections/`. Areas and
fare amounts themselves always come from `src/config/site.ts`, so there is only
one place to update them.

## The ride request form

The form in `src/components/sections/LeadForm.tsx` checks:

- Name, phone, pickup, destination, and date are all required.
- Phone numbers are stripped of spaces and hyphens, then matched against
  `^(?:\+?88)?01[3-9]\d{8}$`.
- Pickup and destination show the coverage-area list as autocomplete options.
- The date cannot be earlier than today.

Nothing is stored in a database. Submissions go to Netlify Forms.

- Success: confirmation, plus a WhatsApp link to the site config number with
  the request details prefilled and URL-encoded in the message text.

### How Netlify Forms is wired

`public/__forms.html` contains a hidden static copy of the form named
`ride-request`. Netlify scans it at deploy time to register the form. The React
form posts URL-encoded values to `/__forms.html` with the same `form-name`, so
Netlify accepts the submission.

**Netlify Forms only works after deploying to Netlify.** Local development has
no Netlify form handler, so the POST fails and the form correctly shows its
error state and the fallback phone number. Test a real submission on the
deployed site.

## Telegram notification

Netlify invokes `netlify/functions/submission-created.ts` for verified form
submissions. It sends plain-text Telegram messages for `ride-request` only and
ignores submissions with a filled honeypot. The message includes the ride
details and a WhatsApp link for the rider to contact the customer. Netlify
Forms stores the request even if the Telegram notification fails.

### Telegram setup

1. Open `@BotFather`, run `/newbot`, and copy the bot token. Keep it private.
2. Open your bot and send it any message. A bot cannot message you first.
3. Request `https://api.telegram.org/bot<TOKEN>/getUpdates` using the token
   locally. Copy `result[].message.chat.id` from your message.
4. Verify the token and chat ID before deploying. In fish, run:

   ```fish
   read --silent --prompt-str 'Bot token: ' TELEGRAM_BOT_TOKEN
   read --prompt-str 'Chat ID: ' TELEGRAM_CHAT_ID
   curl --fail-with-body --silent --show-error \
     "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/sendMessage" \
     --data-urlencode "chat_id=$TELEGRAM_CHAT_ID" \
     --data-urlencode 'text=Khulna Jabo setup test'
   set --erase TELEGRAM_BOT_TOKEN TELEGRAM_CHAT_ID
   ```

   Check that Telegram returns `"ok": true` and the message arrives.
5. In Netlify, open **Site configuration → Environment variables** and set
   `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` for production Functions. Mark
   the values as secret where available. Do not use a `NEXT_PUBLIC_` prefix
   or commit either value.
6. Deploy and submit one test request through the live form. Confirm it
   appears in Netlify Forms and in Telegram. The event function does not run
   under `pnpm dev`.

## Live deployment

- Site: <https://khulna-jabo.netlify.app>
- Netlify project: <https://app.netlify.com/projects/khulna-jabo>
- GitHub: <https://github.com/GregHabiskis/khulna-jabo>

Pushes to `main` trigger a Netlify build from the connected GitHub repository.
`netlify.toml` sets the build command (`pnpm build`), the publish directory
(`.next`), `NODE_VERSION = "22"`, and HTML form detection. It also declares
`@netlify/plugin-nextjs`: Netlify auto-installs the runtime for sites imported
through its UI, but this project was linked through the API, so the plugin is
listed explicitly.

To deploy from this machine instead of pushing:

```fish
netlify deploy --build --prod
```

### Form notifications

An email notification for the `ride-request` form is configured. Manage it
under **Forms → Notifications** in Netlify; use an inbox the team checks, since
every ride request arrives there.

## Verification

Before shipping, run:

```fish
pnpm lint
pnpm build
pnpm start
```

Then open http://localhost:3000 and check the page at narrow and wide widths.
Form submission can only be verified on Netlify.

## Project structure

```text
public/__forms.html              Hidden form Netlify scans at build time
netlify/functions/submission-created.ts  Telegram notification for verified ride requests
src/app/globals.css              HeroUI imports and the whole theme
src/app/layout.tsx               Fonts, metadata, LocalBusiness JSON-LD
src/app/page.tsx                 Section order
src/app/robots.ts                robots.txt
src/app/sitemap.ts               sitemap.xml
src/app/icon.svg                 Favicon / app icon
src/components/sections/         Navbar, Hero, HowItWorks, WhyUs, Fares,
                                 Coverage, Safety, Faq, LeadForm, Footer
src/config/site.ts               Brand, phone, WhatsApp, areas, fares
netlify.toml                     Build and Node settings
```
