# Geaux337 Admin — Authentication Batch 02

Independent Novaris Next.js admin workspace, using the approved organizer design language. Start with Node.js 22 or 24 and npm:

```bash
npm ci
npm run dev
```

Open http://localhost:3003.

## Scope

- Dashboard: client/organizer/listing totals, approval queues, activity and recent audit history.
- Clients: searchable/filterable consumer accounts with details and local suspension/reinstatement.
- Organizers: live paginated application review, approval/rejection, and activation status. Account suspension and linked event management are deferred.
- Events: searchable/filterable listing catalog, publication review, rejection, unpublishing, cross-navigation to organizer profile, schedule, engagement and ticketing data.
- Analytics: illustrative daily active users, registrations, event views, saves and external ticket clicks. Daily active counts are not unique users for the whole period; ticket clicks are not sales.
- Audit logs: read-only fictional historical records; no simulated authoritative logging.
- Settings and admin sign-in: integration status and separate privileged login entry point; Clerk authentication and server-maintained platform administrator allowlist.

## Authentication setup

Copy `.env.example` to `.env.local` only when missing. Use the same Clerk instance as the other applications. Grant the intended owner by adding their Clerk user ID to the server's private `PLATFORM_ADMIN_CLERK_USER_IDS` and restarting it. No registration or user metadata grants administrator access. The dashboard and organizer review API require administrator authorization.

## Development preview for other modules

All sample records and images are isolated under `dev/fixtures` using the approved development fixture convention. Production catalogs return unavailable without loading samples. Mutations are session-local previews only, require a reason, and disappear on a full refresh. Organizer approval/rejection now uses the live server and records the reviewer and time. The other preview actions do not mutate real data or generate actual audit records. No event is published and no Stripe action occurs. Organizer-account suspension does not simulate cascading event changes. The server must define lifecycle policies, authorization, audit logging, and identity enforcement before any real data or changes are connected. The workspace is guarded; other production business modules still require their own API authorization.

Native ticketing remains a future UI state and cannot be approved in preview. Clerk identity and organizer approval authorization are implemented; other domain authorization remains to be built. Fixture imagery is reused from the approved client/organizer previews (client README documents Unsplash source IDs). No repository remotes were created or modified.

## Verification commands

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

Use `npm run dev:clean` to rebuild the Next.js cache. See `AGENTS.md` and `UI-BATCH-01.md` for standards and delivery manifest.
