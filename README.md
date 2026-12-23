# Geaux337 Admin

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
- Analytics: live daily active consumer users, new app accounts, event views, saves and external ticket clicks. Daily active counts are not unique users for the whole period; ticket clicks are not sales.
- Audit logs: read-only fictional historical records; no simulated authoritative logging.
- Settings and admin sign-in: integration status and separate privileged login entry point; Clerk authentication and server-maintained platform administrator allowlist.

## Authentication setup

Copy `.env.example` to `.env.local` only when missing. Use the same Clerk instance as the other applications. Grant the intended owner by adding their Clerk user ID to the server's private `PLATFORM_ADMIN_CLERK_USER_IDS` and restarting it. No registration or user metadata grants administrator access. The dashboard and organizer review API require administrator authorization.

## Events — live in Batch 18B

The existing Clerk-protected admin workspace reads and writes the server's Events API. Create drafts and publish complete platform-owned listings, edit platform-owned draft/published listings, and moderate organizer-owned events without editing their content. Decisions require a reason and preserve server history. Event lists refresh from PostgreSQL; no sample-event fallback is used. Passed and archived listings remain in the admin catalog.

External ticket links, business websites, and cover images accept HTTPS URLs. File uploads, native ticket purchases, and paid promotion activation are not connected. Promotion selections are stored as requests only. Other unfinished modules retain their separately identified development previews; production sample data is not used.

## Verification commands

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

Use `npm run dev:clean` to rebuild the Next.js cache. See `AGENTS.md` and `UI-BATCH-01.md` for standards and delivery manifest.

## Event analytics — Batch 21

Dashboard activity and the Analytics 7/14-day selector use the authenticated platform-wide API, grouped by Central civil date. Event management lists and details display all-time view, successful save action and external ticket click counts, including retained archived events. New app accounts means first local identities, not necessarily Clerk registration timestamps. The client directory still supplies the Clerk account total. No ticket revenue/transactions are inferred from clicks. Refresh Analytics or event lists for updated totals.

## Promotion management — Batch 22

Open Events → a published event with a non-standard requested plan → Promotion status. Use Grant complimentary promotion or Revoke promotion and confirm with a reason. The server enforces administrator access and the event version. Current grant status and Central schedule appear in event details and the event list. Grants are complimentary only and expire automatically, with actor/reason history retained in PostgreSQL. Payment integration remains deferred to Stripe (Batch 24). No payment is processed or falsely recorded.

## Location services — Batch 23

Set `NEXT_PUBLIC_GEOAPIFY_API_KEY` in the existing private .env.local with the browser map key. Choose the city, type the street address and select a matching result. The optional map pin can be adjusted by tapping the map or removed. Editing the address or city clears any prior coordinates. An unlocated event may still be saved or published, but will be absent from the consumer map. Address search uses the authenticated server endpoint; the browser key is used only for map tiles. Install updated lockfile with npm ci. No database migration.

## Event covers — Batch 23A

The event form accepts an uploaded single-frame JPEG, PNG or WebP (up to 10 MiB) or an external HTTPS image URL. Uploads are authenticated against the event API; the server optimizes them and returns a private thumbnail preview. Save and publish are disabled during upload. Existing managed images can be previewed on reopened events; replacing/removing a cover or entering a URL changes the selection when the event is saved. No storage credentials belong in this repository. Apply the server migration and R2 configuration first.
