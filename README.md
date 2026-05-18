# Builders

A minimal social platform for people building things. Share ideas and project
updates in a feed; view other builders' profiles; follow the ones whose work you
want to keep up with.

## Features

- Sign up with a username + password (no email required)
- Post **ideas** or **project updates** with an optional project name + link
- A reverse-chronological feed of yourself + everyone you follow
- Public profile pages at `/b/<username>` with all of a builder's posts
- Discover page that lists every builder, with follow/unfollow
- Edit your display name, bio, and website in Settings
- Delete your own posts

Intentionally _not_ included: likes, replies, DMs, images, notifications,
search, hashtags. Add them later if you want them.

## Stack

- [Next.js 14](https://nextjs.org) App Router + Server Actions
- TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) (single file
  database at `./data/app.db`)
- Node `crypto` (scrypt) for password hashing, random session tokens stored in
  an httpOnly cookie

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

The SQLite database lives at `./data/app.db` and is created on first run. To
reset everything, stop the dev server and delete the `data/` directory.

## Project layout

```
src/
  app/
    layout.tsx              # Shared shell + nav
    page.tsx                # Home: feed (logged in) or landing (logged out)
    login/                  # /login
    signup/                 # /signup
    builders/               # /builders — discover all builders
    b/[username]/           # /b/<username> — public profile
    settings/               # /settings — edit your own profile
  components/
    NavBar.tsx
    PostForm.tsx
    PostCard.tsx
    FollowButton.tsx
  lib/
    db.ts                   # SQLite setup + schema
    auth.ts                 # scrypt password hashing + token generation
    session.ts              # cookie + current-user lookup
    actions.ts              # All server actions (signup, login, post, follow…)
    queries.ts              # Read queries used by pages
    time.ts                 # "2h ago" helper
```

## Notes on data

The schema is in `src/lib/db.ts`:

- `users(id, username, password_hash, display_name, bio, website, created_at)`
- `posts(id, user_id, kind, body, project, link, created_at)` where
  `kind ∈ {idea, update}`
- `follows(follower_id, followee_id, created_at)` — composite primary key
- `sessions(token, user_id, created_at)` — server-side session store

To swap SQLite for Postgres later, replace `src/lib/db.ts` and the prepared
statements in `actions.ts` / `queries.ts`. Everything else is plain Next.js.
