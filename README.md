# Lift

Mobile-first, single-user web app for logging a fixed five-day Push / Pull / Legs / Upper / Lower plan. Built for one-handed use between sets.

Stack: Next.js 16 (App Router, TypeScript, Tailwind v4), Supabase (Postgres + Auth via `@supabase/ssr`), Recharts, pnpm, deployed on Railway.

## Environment variables

Copy `.env.example` to `.env.local` for local development and set the same values on Railway.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_...`). The legacy anon key also works under `NEXT_PUBLIC_SUPABASE_ANON_KEY`. |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the app, e.g. `https://<app>.up.railway.app`. Used for the magic-link redirect. |
| `ALLOWED_EMAIL` | The only email allowed to sign in. Checked server-side in `src/proxy.ts`. |

## 1. Supabase project

1. Create a project at [supabase.com](https://supabase.com) and copy the URL and publishable key from Settings → API.
2. Run the migration in `supabase/migrations/`. Either:

   ```bash
   supabase login
   supabase link --project-ref <project-ref>
   supabase db push
   ```

   or paste the contents of `supabase/migrations/20260925000000_init.sql` into the SQL editor and run it.

3. Create your user once: Authentication → Users → "Add user" with the email from `ALLOWED_EMAIL`. Sign-ups are disabled, so this is the only way to create the account.

### Auth settings

Authentication → Sign In / Providers → Email:

- **Allow new users to sign up: off**
- Confirm email can stay on; the OTP flow handles it.

Authentication → URL Configuration:

- Site URL: `https://<app>.up.railway.app`
- Redirect URLs: `https://<app>.up.railway.app/auth/confirm` (add `http://localhost:3000/auth/confirm` for local dev)

Authentication → Emails → Templates → **Magic Link**: the default template only has the link. Replace the body so it includes the six-digit code as well, for example:

```html
<h2>Your Lift sign-in code</h2>
<p style="font-size:32px;font-weight:700;letter-spacing:6px">{{ .Token }}</p>
<p>Enter this code in the app. It expires in one hour.</p>
<p>Or open this link in a browser: <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email">Sign in</a></p>
```

Why code first: on iOS a magic link opens in Safari, not in the installed PWA, which has its own cookie storage. Typing the code inside the app avoids that.

Sessions are long-lived: the Supabase client refreshes the access token with the refresh token automatically, and the proxy writes refreshed cookies on every request. You can raise the refresh-token lifetime under Authentication → Sessions if you want to log in even less often.

## 2. Local development

```bash
pnpm install
cp .env.example .env.local   # fill in values
pnpm dev
```

The plan lives in `src/plan.ts`. Logs reference exercises by `slug`, so exercises can be renamed or reordered without breaking history. Don't change a slug that already has logs.

## 3. Railway

1. Push this repo to GitHub.
2. In Railway: New Project → Deploy from GitHub repo → pick the repo. Railway detects Next.js via Nixpacks/Railpack and runs `pnpm install` and `pnpm build`.
3. Set the four environment variables under the service → Variables. `NEXT_PUBLIC_*` values are inlined at build time, so redeploy after changing them.
4. Settings → Networking → Generate Domain to get the `*.up.railway.app` URL. Put that URL into `NEXT_PUBLIC_SITE_URL` and into the Supabase URL configuration above.
5. Every push to `main` triggers a deploy.

The start command is `next start -p $PORT` (see `package.json`), which binds to the port Railway injects. `railway.json` pins the builder and health check.

## 4. Verifying RLS

All three tables have row level security with `user_id = auth.uid()` for select, insert, update and delete. To verify, create a second user in the Supabase dashboard, sign in with their credentials via the REST API and query `set_logs`: the result is an empty array, and inserts fail with a policy violation.

```bash
curl "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/set_logs?select=*" \
  -H "apikey: $NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" \
  -H "Authorization: Bearer <second user's access token>"
# -> []
```

## Travel mode

A session is logged in one of two modes, `gym` or `travel`. Travel replaces every exercise with a hotel-room version (floor, bed, chair, desk, door handle, towel, water bottles, a loadable backpack) defined in `TRAVEL_PLAN` in `src/plan.ts`. Travel exercises have their own slugs, so gym and travel history never mix, while the muscle group keeps weekly volume comparable. The toggle sits under the day title; a new session defaults to the mode of the previous session. Exercises marked `repsOnly` hide the weight stepper and progress by reps or tempo.

The `mode` column was added in `supabase/migrations/20260925120000_session_mode.sql`; run it the same way as the initial migration.

## Behaviour notes

- **Today** opens the workout for the current weekday in Europe/Zurich. Saturday and Sunday show the week summary.
- **Other days**: a Mon to Fri strip sits above the workout, in the layout shared by `/` and `/day/<key>` (`src/app/(days)`), so it stays mounted and its highlight slides to the tapped day while the page content slides in from that side. Each page reports its day to the strip with `<ShowingDay>`. The day the home screen shows redirects from `/day/<key>` to `/`. Other days open `/day/<key>` with its exercises, targets and last session's sets. "Train this today" opens `/?day=<key>`, which trains that day's workout instead of the scheduled one (weekends too). One workout per date: once a set is logged, today's session decides the workout; until then, the first confirmed set switches the session's `day_key`. Week tiles match sessions by workout, so a swapped day still shows as done.
- **Rep range**: while a set is being entered, reps below the exercise's range turn red with a "Below target" line, reps above it turn yellow with an "Add weight next time" line. Done rows show a small ▼ or ▲ after the reps when they were outside the range.
- **Prefill**: each set row starts with the last session's weight and reps for the same set index.
- **Bodyweight exercises** (`bodyweight: true` in `src/plan.ts`, e.g. Pull Up): the weight field is the added load, not the total. It shows "BW" at zero and "+2.5 kg added" once load is on, and history reads "BW × 8, 8, 7" or "BW +5 × 8". Logs still store the added load in `weight_kg`. Progress for these exercises is rep-based: the best set is the heaviest added load and then the most reps at it, a PR is a best set that beats every previous session's, "Beat last time" compares total reps, and the exercise chart plots best-set reps and total reps. Their kg volume (added load × reps) still counts towards session and week volume but is left out of the "vs last time" session delta.
- **Progression chip** appears when the last session had every planned set at one weight with every set at `repMax`. Tapping applies `+incrementKg` to the unconfirmed rows. It is never applied automatically.
- **Rest timer** stores its end timestamp in `localStorage`, so it stays correct after the phone locks. At zero it vibrates (Android), beeps (all platforms, after the first tap unlocked audio) and flashes. It only fires while Lift is in the foreground: iOS freezes the page in the background, and the Web Audio beep respects the silent switch.
- **iOS Clock timer** (opt-in toggle on the workout screen, iPhone and iPad only): every confirmed set opens the Shortcuts app with `shortcuts://run-shortcut?name=Lift%20Rest&input=text&text=<seconds>`. A Shortcut named exactly `Lift Rest` with a Clock "Start Timer" action set to Shortcut Input seconds then rings on the lock screen and in other apps, regardless of the silent switch. Create the Shortcut once in the Shortcuts app; the toggle itself carries no setup instructions. The setting lives in `localStorage` under `lift.clockTimer`.
- **PRs** on the summary card: an exercise counts when its best Epley e1RM beats every previous session of that exercise (needs at least one previous session). Bodyweight exercises compare best sets by added load, then reps.
- **Offline**: the service worker caches static assets only. If a save fails the row shows "Not saved, retry".
