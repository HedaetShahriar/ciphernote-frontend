# Ciphernote — Frontend

A private writing studio for the Ciphernote API. Notes, a public journal, an
admin member directory, and the interests index — presented as a considered,
modern studio rather than a generic dashboard.

## Stack

- **Next.js 16.5** (App Router, Turbopack, Cache Components, Partial Prefetching,
  React Compiler) and **React 19**
- **Tailwind CSS v4**
- **shadcn/ui** (Radix base, Nova preset) with a custom forest-and-lime theme
- **Tabler Icons** throughout the shadcn primitives
- **Sonner** for notifications and **cmdk** for the ⌘K quick-jump palette
- **Geist** for the interface, **EB Garamond** for note and post bodies,
  **Geist Mono** for metadata
- **Next rewrites** proxy the REST API so the browser stays on one origin

## Run it

The frontend expects the API at `http://localhost:5000`. The backend lives at
[`HedaetShahriar/ciphernote-backend`](https://github.com/HedaetShahriar/ciphernote-backend).

```bash
# Terminal 1 — backend
cd ../ciphernote
npm install
npm run seed # first time only
npm run dev

# Terminal 2 — frontend
cd ../ciphernote-frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

### Demo credentials

With the default values from `ciphernote/.env.example`, `npm run seed` creates:

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@ciphernote.local` | `AdminDemo123!` |
| User | `alice@ciphernote.local` | `UserDemo123!` |

These are intentionally public demo accounts for the portfolio app. Change
`ADMIN_PASSWORD` and `DEMO_USER_PASSWORD` in the backend `.env` before deploying
with real data. Bob, Carol, and the 12 seeded community members receive random
passwords.

The sign-in panel also includes one-click **Admin** and **User** demo buttons that
fill the email and password fields. These buttons use the default values above;
update `DEMO_ACCOUNTS` in `src/components/auth/auth-form.tsx` if you change the
seeded credentials. The seed also creates 12 community members and enough
notes/posts to exercise pagination, the people directory, interest groups, and
the public journal. You can also register a new account from the landing page.

### API proxy

`/api/v1/*` is rewritten to `API_PROXY_TARGET` (default
`http://localhost:5000`). Keeping the API behind the same origin means the
httpOnly refresh cookie works as a first-party cookie and the backend CORS
settings do not need to change.

```bash
# .env.local, only if the API lives somewhere else
API_PROXY_TARGET=https://api.example.com
```

See `.env.example`.

## Deploy on Vercel

The frontend is Vercel-ready; the API should be deployed separately on a
persistent host such as Render, Railway, Fly.io, or a VPS. The Express + MongoDB
backend is not a good fit for Vercel serverless functions because it uses a
persistent database connection, in-memory rate limits, and long-lived refresh
tokens.

1. Import this repository into Vercel and use the default Next.js settings.
2. Add `API_PROXY_TARGET` for **Production** and **Preview** environments:
   `https://your-backend.example.com`. Use HTTPS and no trailing slash.
3. Redeploy after changing `API_PROXY_TARGET`; the rewrite target is read during
   the build.
4. Set the backend's `CLIENT_URL` to the deployed frontend origin and deploy the
   backend with `NODE_ENV=production`.

`API_PROXY_TARGET` is server-only. Do not expose it as `NEXT_PUBLIC_*`.

Because `/api/v1/*` is proxied through Vercel, the browser and API remain on the
same origin. The backend's httpOnly refresh cookie therefore works as a
first-party cookie without CORS changes. The backend must be served over HTTPS
so its `Secure` production cookie is accepted.

### Backend deployment checklist

- Generate fresh `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` values.
- Set `MONGODB_URI` to the deployed MongoDB database.
- Set `CLIENT_URL` to the Vercel production URL.
- Change `ADMIN_PASSWORD` and `DEMO_USER_PASSWORD`; never deploy the published
  demo admin password against a real database.
- Run `npm run seed` only against the intended demo database.
- Allow the backend host to reach MongoDB Atlas, and configure any required IP
  access rules.

### Vercel CLI

```bash
vercel
vercel env add API_PROXY_TARGET production
vercel env add API_PROXY_TARGET preview
vercel --prod
```

Vercel builds the frontend with its default `npm run build` command and uses
Node 24 from the package engines and `.nvmrc`.

## What is covered

- **Authentication** — register, login, logout, session bootstrap through the
  httpOnly refresh cookie, deduplicated refresh rotation, and in-memory access
  tokens. The UI also handles expired sessions and API-down states.
- **Notes** — paginated list, local page filter, create, read, edit, delete with
  discard and delete confirmations. Admins can read every note; editing and
  deleting remain with the owner.
- **Journal** — write a public post, page through your published posts, copy a
  share link, and open a standalone public post page at `/p/[id]`.
- **Interests** — admin-only aggregation of members grouped by interest, with
  per-thread member drawers and pagination.
- **People** — admin-only member directory built with the shadcn table:
  search/filter, create with an accessible role picker, edit, quick
  promote/demote actions with confirmation, delete, and view a member's public
  posts. Role changes revoke the target member's access tokens immediately.
- **Settings** — profile and interests editing, email/password changes with the
  current-password requirement, an account summary, and sign out.
- **Quick jump** — ⌘K / Ctrl+K opens the command palette for navigation and new
  notes.
- **Responsive** — a persistent studio sidebar on desktop and a shadcn sheet on
  mobile.

## API integration notes

- Access tokens are held in memory only. The refresh cookie is httpOnly and
  scoped by the API to `/api/v1/auth`, so the Next proxy keeps it first-party.
- Concurrent refreshes share one in-flight request to respect refresh-token
  rotation.
- Every request uses the envelope `{ success, message, data, pagination,
  errors }`; validation issues are mapped to inline form errors.
- Lists keep their server pagination; the note and member filters are
  explicitly scoped to the currently loaded page.

## Project shape

```text
src/
  app/                    routes, route metadata, loading/error boundaries
    workspace/            authenticated studio segment
      error.tsx           route error boundary
      loading.tsx         route skeleton
    p/[id]/               public post page + skeleton
  components/
    ui/                   shadcn components (Radix base)
    ui-kit/               project wrappers, one concern per file
      button.tsx          Button + IconButton
      form.tsx            TextField / TextAreaField / PasswordField
      feedback.tsx        ErrorNotice / FormError / EmptyState / Skeleton
      page-header.tsx     shared page heading
      pagination.tsx      shared pagination bar
      modal.tsx           shared dialog shell
      search-field.tsx    shared page filter
      section-card.tsx    settings-style section + form actions
    workspace/            sidebar, navigation config, command palette
    workspace-shell.tsx   workspace composition root
    auth-panel.tsx        session panel shell
    auth/                 auth form, mode type, session loading
    landing.tsx           split-screen entry page
    note-sheet.tsx        note reader / writer dialog
    post-sheet.tsx        journal composer and reader
    user-form.tsx         admin member form
    user-posts-sheet.tsx  public posts drawer
  features/
    notes/                view, card, skeleton, owner-name hook
    journal/              view, row, skeleton
    interests/            view, card, member modal, skeleton
    people/               view, table, skeleton
    settings/             view + profile/access forms + account summary
    posts/                public post view and skeleton
  hooks/
    use-paged-query.ts    keyed pagination/loading/error state
    use-search-filter.ts  local page filtering
    use-async-data.ts     one-off keyed GET resources
  lib/
    api.ts                public API composition
    http.ts               fetch, refresh rotation, session expiry, errors
    services/             auth, notes, users, posts, pagination helpers
    validation.ts         shared email/password/name rules
    auth-context.tsx      auth state and bootstrap
    types.ts format.ts events.ts
```

## Scripts

```bash
npm run dev      # development server on :3000
npm run build    # production build + type checking
npm run start    # serve the production build
npm run lint     # ESLint
```

## Design notes

The visual language is a warm bone paper against deep forest ink, with a single
lime signal colour. Interface type is Geist; note and post bodies use EB Garamond
to make the writing surface feel like a page rather than a form. Metadata is set
in Geist Mono. Focus states, the light/dark surface split, reduced-motion
handling, and responsive collapse are designed into the shared primitives.

## Architecture notes

- The authenticated workspace is intentionally a client-rendered SPA boundary:
  the access token lives in memory, and route pages own their interactive data
  flows. The layout itself is a Server Component; only the session guard and
  shell cross into the client bundle.
- Route-level `loading.tsx` and `error.tsx` boundaries give every async segment
  a recovery path without duplicating layout. The public post route also ships
  its own loading skeleton.
- Paged resources share `usePagedQuery`, so notes, journal posts, members, and
  interests use the same request keying, cancellation, retry, and pagination
  semantics. Search filtering is shared through `useSearchFilter`.
- Modal components are mounted only while open. This keeps their local form
  state fresh without reset effects and avoids carrying hidden dialogs in the
  client tree.
- API transport and endpoint services are separate: `http.ts` owns tokens,
  refresh rotation, and envelope parsing; `lib/services/*` is a typed endpoint
  layer that is easy to extend.
