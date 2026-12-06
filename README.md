# Khulna Jabo

A single-page landing site for **Khulna Jabo**, a motorbike taxi service in
Khulna, Bangladesh. Visitors can see how the service works, check sample
fares, browse covered areas, and request a ride.

![Preview](preview.png)

Built with Next.js App Router, TypeScript, Tailwind CSS v4, HeroUI v3, and
lucide-react.

- Static pages, TinaCMS for editing site content, and a Netlify Function that sends a Telegram notification for each verified ride request.
- No application database or customer accounts. Netlify Forms still stores ride requests; Tina stores site copy in Git.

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
pnpm test
pnpm build
pnpm start
```

## Editing content

Tina’s **Site content** collection groups the copy by section, including form
labels, validation and confirmation messages, navigation, SEO, and shared
settings. **Settings and SEO** contains the brand, phone, hours, service areas,
and **Shared links and buttons**. Edit a shared label once to update every
matching navigation link or button. **Fares table** starts with the three prices.
The public site reads the version of `content/site/` in the deployed Git commit.
No Tina API call is needed to view the site or request a ride.

### Edit locally

```fish
pnpm tina:dev
```

Open <http://localhost:3000/admin/index.html> for the editor and
<http://localhost:3000> for the site. Saving in the local editor updates the
matching JSON file. Review and commit that change when you're ready to publish.
Use this development editor only on a trusted local machine; it does not
require a sign-in.

### Enable the live admin

1. In [TinaCloud](https://app.tina.io/), create a project for
   `GregHabiskis/khulna-jabo`. When installing the Tina GitHub App, grant
   access to **only this repository**. Use `main` as the production branch.
2. In the Tina project, allow the production site URL
   `https://khulnajabo.netlify.app` and invite only the people who should
   have edit access.
3. In **Netlify → Site configuration → Environment variables**, set
   `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN` (the TinaCloud read-only token)
   for production builds. Keep `TINA_TOKEN` private and never prefix it with
   `NEXT_PUBLIC_`. Netlify supplies the branch; `NEXT_PUBLIC_TINA_BRANCH` can
   override it if needed.
4. Redeploy, then sign in at
   <https://khulnajabo.netlify.app/admin/index.html>. Open **Site content**
   and select a section. Edits appear in the preview as you type without
   changing the public site. Saving writes to GitHub, then Netlify
   automatically builds and publishes the saved copy.

Without both build variables, the production admin URL returns 404 rather
than exposing the unauthenticated local editor. The public site still builds.

Use the international phone number (for example, `+8801911678797`) to control
the displayed number and both contact links. Enter service hours in `HH:MM`
with 24-hour values. Keep named placeholders such as `{name}` intact in
messages so the booking details can be filled in. Fares remain samples;
replace them in **Fares table** before advertising them as live rates.

### Colours and shape

The visual system is defined in `src/app/globals.css`. The semantic palette
maps to the existing HeroUI v3 tokens. Use `bg-content1` through `bg-content4`
for surfaces, `border-divider` for separators, and `outline-focus` for focus
indicators. Use 12px `rounded-medium` controls, 14px `rounded-large` panels,
and fully rounded chips. The project-local OpenCode skills in
`.opencode/skills/` cover audit, implementation, and verification separately.

There is no dark mode and no theme toggle, by design.

HeroUI's stylesheet is imported component by component at the top of
`globals.css` to keep the CSS small. If you add a new HeroUI component, add its
component CSS import there too (for example
`@import "@heroui/styles/components/badge.css" layer(components);`).

## The ride request form

The form in `src/components/sections/LeadForm.tsx` checks:

- Name, phone, pickup, destination, date, and time are all required.
- Phone numbers are stripped of spaces and hyphens. The form accepts `01`
  followed by nine digits, with or without the `+88` prefix.
- Pickup and destination show the coverage-area list as autocomplete options.
- The date and time must be within the published service hours and cannot
  be earlier than the current minute in Khulna, regardless of device time zone.

Nothing is stored in a database. Submissions go to Netlify Forms.

- Success confirms that the form accepted the request. A rider still needs to
  call back to confirm the trip.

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
submissions. It sends plain-text Telegram messages for valid `ride-request`
submissions only and ignores submissions with a filled honeypot. Fast
submissions are not dropped just for being fast. The message includes the ride
details and a WhatsApp link for the rider to contact the customer. Netlify
Forms stores the request even if the Telegram notification fails. If delivery
of the form event is delayed past the requested minute, the function skips
that Telegram alert; staff can still find the request in Forms.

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

- Site: <https://khulnajabo.netlify.app>
- Netlify project: <https://app.netlify.com/projects/khulnajabo>
- GitHub: <https://github.com/GregHabiskis/khulna-jabo>

Pushes to `main` trigger a Netlify build from the connected GitHub repository.
`netlify.toml` sets the build command (`pnpm test && pnpm build`), the publish
directory (`.next`), `NODE_VERSION = "22"`, and HTML form detection. It also declares
`@netlify/plugin-nextjs`: Netlify auto-installs the runtime for sites imported
through its UI, but this project was linked through the API, so the plugin is
listed explicitly.

To deploy from this machine instead of pushing:

```fish
netlify deploy --build --prod
```

### Form notifications

Use **Forms → Notifications** in Netlify to confirm that `ride-request` sends
email to an inbox the team checks. With the inbox owner’s approval, use one
marked test request after deployment and confirm receipt in Netlify Forms,
email, and Telegram.

If Telegram stops arriving, check the email inbox and Netlify Forms for
requests before trying to resend anything. In the `submission-created` function
logs, look for `BOOKING_TELEGRAM_FAILURE`. If a log monitor is already
connected, alert the team when two failures appear in 10 minutes. Check the
bot credentials and destination, then follow up on stored requests. The
function does not retry Telegram sends automatically.

## Verification

Before shipping, run:

```fish
pnpm lint
pnpm test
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
src/components/sections/         Navbar, Hero, HowItWorks, Fares,
                                 Coverage, Safety, Faq, LeadForm, Footer
content/site/                    Editable TinaCMS documents
tina/                            Tina admin configuration and field schema
src/config/site.ts               Shared content and derived contact links
netlify.toml                     Build and Node settings
```
