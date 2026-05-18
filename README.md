# Builders

A minimal, clickable mockup of a social platform for people building things.
Share ideas and project updates in a feed; view other builders' profiles;
follow the ones whose work you want to keep up with.

**Mockup mode:** there is no database. The app ships with a small set of
fictional builders and their posts. Any account you create, posts you write,
follows you toggle, and profile edits you make are stored in your browser
cookie for the session — they don't persist server-side and they aren't
visible to anyone else. Click **Reset** in the banner to wipe your session
state.

## Features

- Log in as one of the sample builders, or sign up with any username
- Post **ideas** or **project updates** with an optional project name + link
- Reverse-chronological feed of yourself + everyone you follow
- Public profile pages at `/b/<username>`
- Discover page that lists every builder, with follow/unfollow
- Edit your display name, bio, and website in Settings
- Delete posts you've written this session

Intentionally _not_ included: persistence, real auth, likes, replies, DMs,
images, notifications, search.

## Stack

- [Next.js 14](https://nextjs.org) App Router + Server Actions
- TypeScript + Tailwind CSS
- Zero runtime dependencies beyond Next/React. State lives in two httpOnly
  cookies (`mb_persona` for which builder you are, `mb_state` for a base64
  JSON blob with follows, session posts, and profile overrides).

Because there's no DB and no native modules, this deploys cleanly to Vercel,
Netlify, Cloudflare Pages, or any Node host.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Project layout

```
src/
  app/
    layout.tsx              # Shared shell + nav + demo banner
    page.tsx                # Home: feed (logged in) or landing (logged out)
    login/                  # /login — pick a sample persona or any name
    signup/                 # /signup — create a custom persona
    builders/               # /builders — discover all builders
    b/[username]/           # /b/<username> — public profile
    settings/               # /settings — edit your profile
  components/
    DemoBanner.tsx
    NavBar.tsx
    PostForm.tsx
    PostCard.tsx
    FollowButton.tsx
  lib/
    mock.ts                 # Fictional users + posts that ship with the app
    state.ts                # Cookie-backed session state helpers
    session.ts              # "Who am I?" lookup
    actions.ts              # Server actions (login, post, follow, …)
    queries.ts              # Read helpers used by pages
    time.ts                 # "2h ago" formatter
```

## Adding real persistence later

When you want this to be a real product:

1. Pick a serverless-friendly database — Turso (libSQL) keeps the SQL nearly
   identical to vanilla SQLite; Neon or Vercel Postgres are both good Postgres
   options.
2. Replace `src/lib/state.ts` and `src/lib/mock.ts` with a real data layer.
3. Add password hashing back into `signupAction` / `loginAction` (scrypt via
   Node's `crypto` is plenty) and a server-side session table.

Everything else — pages, components, server actions — should keep working with
small changes.
