# Admin UI-01 — file manifest

All files are new in the independent admin repository. No client or organizer files changed.

| Change | Path                                                              | Responsibility                                       |
| ------ | ----------------------------------------------------------------- | ---------------------------------------------------- |
| Create | `.gitignore`                                                      | Shared approved Novaris/Geaux337 foundation          |
| Create | `.prettierignore`                                                 | Shared approved Novaris/Geaux337 foundation          |
| Create | `AGENTS.md`                                                       | Shared approved Novaris/Geaux337 foundation          |
| Create | `README.md`                                                       | Repository setup and documentation                   |
| Create | `UI-BATCH-01.md`                                                  | Repository setup and documentation                   |
| Create | `dev/fixtures/analytics.json`                                     | Development-only sample records                      |
| Create | `dev/fixtures/audit-logs.json`                                    | Development-only sample records                      |
| Create | `dev/fixtures/clients.json`                                       | Development-only sample records                      |
| Create | `dev/fixtures/events.json`                                        | Development-only sample records                      |
| Create | `dev/fixtures/images/preview-acoustic.jpg`                        | Previously approved development imagery              |
| Create | `dev/fixtures/images/preview-art.jpg`                             | Previously approved development imagery              |
| Create | `dev/fixtures/images/preview-family.jpg`                          | Previously approved development imagery              |
| Create | `dev/fixtures/images/preview-market.jpg`                          | Previously approved development imagery              |
| Create | `dev/fixtures/images/preview-nightlife.jpg`                       | Previously approved development imagery              |
| Create | `dev/fixtures/organizers.json`                                    | Development-only sample records                      |
| Create | `eslint.config.mjs`                                               | Shared approved Novaris/Geaux337 foundation          |
| Create | `next.config.ts`                                                  | Shared approved Novaris/Geaux337 foundation          |
| Create | `package-lock.json`                                               | Repository setup and documentation                   |
| Create | `package.json`                                                    | Repository setup and documentation                   |
| Create | `postcss.config.mjs`                                              | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/app/(workspace)/analytics/page.tsx`                          | Route composition                                    |
| Create | `src/app/(workspace)/audit-logs/page.tsx`                         | Route composition                                    |
| Create | `src/app/(workspace)/clients/[clientId]/page.tsx`                 | Detail route composition                             |
| Create | `src/app/(workspace)/clients/page.tsx`                            | Route composition                                    |
| Create | `src/app/(workspace)/events/[eventId]/page.tsx`                   | Detail route composition                             |
| Create | `src/app/(workspace)/events/page.tsx`                             | Route composition                                    |
| Create | `src/app/(workspace)/layout.tsx`                                  | Route composition                                    |
| Create | `src/app/(workspace)/organizers/[organizerId]/page.tsx`           | Detail route composition                             |
| Create | `src/app/(workspace)/organizers/page.tsx`                         | Route composition                                    |
| Create | `src/app/(workspace)/page.tsx`                                    | Route composition                                    |
| Create | `src/app/(workspace)/settings/page.tsx`                           | Route composition                                    |
| Create | `src/app/globals.css`                                             | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/app/layout.tsx`                                              | Route composition                                    |
| Create | `src/app/login/page.tsx`                                          | Route composition                                    |
| Create | `src/app/not-found.tsx`                                           | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/layout/AppProviders.tsx`                          | Shared workspace presentation                        |
| Create | `src/components/layout/PageHeading.tsx`                           | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/layout/Sidebar.tsx`                               | Shared workspace presentation                        |
| Create | `src/components/layout/ThemeMenu.tsx`                             | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/layout/Topbar.tsx`                                | Shared workspace presentation                        |
| Create | `src/components/layout/WorkspaceShell.tsx`                        | Shared workspace presentation                        |
| Create | `src/components/ui/Button.tsx`                                    | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/Card.tsx`                                      | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/ConfirmAction.tsx`                             | Domain-independent UI primitive                      |
| Create | `src/components/ui/DataTable.tsx`                                 | Domain-independent UI primitive                      |
| Create | `src/components/ui/DetailFields.tsx`                              | Domain-independent UI primitive                      |
| Create | `src/components/ui/DropdownMenu.tsx`                              | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/FilterToolbar.tsx`                             | Domain-independent UI primitive                      |
| Create | `src/components/ui/Input.tsx`                                     | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/Label.tsx`                                     | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/MediaImage.tsx`                                | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/MetricCard.tsx`                                | Domain-independent UI primitive                      |
| Create | `src/components/ui/SectionHeading.tsx`                            | Domain-independent UI primitive                      |
| Create | `src/components/ui/Select.tsx`                                    | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/components/ui/StatusBadge.tsx`                               | Domain-independent UI primitive                      |
| Create | `src/components/ui/Textarea.tsx`                                  | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/features/analytics/analytics.types.ts`                       | analytics domain contract / catalog                  |
| Create | `src/features/analytics/api/analytics-catalog.ts`                 | analytics domain contract / catalog                  |
| Create | `src/features/analytics/components/ActivityChart.tsx`             | analytics domain-owned UI                            |
| Create | `src/features/analytics/components/AnalyticsOverview.tsx`         | analytics domain-owned UI                            |
| Create | `src/features/analytics/components/AnalyticsPage.tsx`             | analytics domain-owned UI                            |
| Create | `src/features/audit-logs/api/audit-logs-catalog.ts`               | audit-logs domain contract / catalog                 |
| Create | `src/features/audit-logs/audit-logs.types.ts`                     | audit-logs domain contract / catalog                 |
| Create | `src/features/audit-logs/components/AuditLogPage.tsx`             | audit-logs domain-owned UI                           |
| Create | `src/features/audit-logs/components/AuditOverview.tsx`            | audit-logs domain-owned UI                           |
| Create | `src/features/auth/components/AdminLogin.tsx`                     | auth domain screen                                   |
| Create | `src/features/clients/api/clients-catalog.ts`                     | clients domain contract / catalog                    |
| Create | `src/features/clients/clients.types.ts`                           | clients domain contract / catalog                    |
| Create | `src/features/clients/components/ClientCatalogProvider.tsx`       | clients domain-owned UI/state                        |
| Create | `src/features/clients/components/ClientDetailPage.tsx`            | clients domain-owned UI/state                        |
| Create | `src/features/clients/components/ClientListPage.tsx`              | clients domain-owned UI/state                        |
| Create | `src/features/clients/components/ClientOverview.tsx`              | clients domain-owned UI/state                        |
| Create | `src/features/clients/components/ClientStatusBadge.tsx`           | clients domain-owned UI/state                        |
| Create | `src/features/clients/hooks/useClientCatalog.ts`                  | clients domain-owned UI/state                        |
| Create | `src/features/events/api/events-catalog.ts`                       | events domain contract / catalog                     |
| Create | `src/features/events/components/EventCatalogProvider.tsx`         | events domain-owned UI/state                         |
| Create | `src/features/events/components/EventDetailPage.tsx`              | events domain-owned UI/state                         |
| Create | `src/features/events/components/EventListPage.tsx`                | events domain-owned UI/state                         |
| Create | `src/features/events/components/EventOverview.tsx`                | events domain-owned UI/state                         |
| Create | `src/features/events/components/EventStatusBadge.tsx`             | events domain-owned UI/state                         |
| Create | `src/features/events/events.types.ts`                             | events domain contract / catalog                     |
| Create | `src/features/events/hooks/useEventCatalog.ts`                    | events domain-owned UI/state                         |
| Create | `src/features/organizers/api/organizers-catalog.ts`               | organizers domain contract / catalog                 |
| Create | `src/features/organizers/components/OrganizerCatalogProvider.tsx` | organizers domain-owned UI/state                     |
| Create | `src/features/organizers/components/OrganizerDetailPage.tsx`      | organizers domain-owned UI/state                     |
| Create | `src/features/organizers/components/OrganizerListPage.tsx`        | organizers domain-owned UI/state                     |
| Create | `src/features/organizers/components/OrganizerOverview.tsx`        | organizers domain-owned UI/state                     |
| Create | `src/features/organizers/components/OrganizerStatusBadge.tsx`     | organizers domain-owned UI/state                     |
| Create | `src/features/organizers/hooks/useOrganizerCatalog.ts`            | organizers domain-owned UI/state                     |
| Create | `src/features/organizers/organizers.types.ts`                     | organizers domain contract / catalog                 |
| Create | `src/features/settings/components/AdminSettings.tsx`              | settings domain screen                               |
| Create | `src/lib/class-names.ts`                                          | Shared approved Novaris/Geaux337 foundation          |
| Create | `src/lib/dates.ts`                                                | Shared pure formatting / development-only server I/O |
| Create | `src/lib/development-catalog.ts`                                  | Shared pure formatting / development-only server I/O |
| Create | `tsconfig.json`                                                   | Shared approved Novaris/Geaux337 foundation          |

## Validation and limitations

- PASS — `npm ci --prefer-offline`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build` (10 generated static pages; dynamic events listing and detail routes).
- PASS — targeted Chromium browser acceptance: dashboard/queues, event search/status filters and approve/reject/unpublish with required reasons, native ticketing gate, consumer search/status filter and suspension/reinstatement, organizer approval/rejection/suspension/reinstatement, linked organizer listing filter and record navigation, analytics range/metric selection, audit filter, dark appearance, 390px navigation and no document horizontal overflow, restricted sign-in preview. Zero uncaught browser errors. These tests ran before the final production-only fixture-trace exclusion and minor label refinements; final static quality gates and production smoke were rerun.
- PASS — production smoke: dashboard, list and detail routes, analytics, audit history, settings and login load with unavailable states; development event/client/organizer/audit records absent. Next.js initially traced fixture images; explicit development-only event guard and production output tracing exclusion resolved the issue. Final production file traces and built server/static chunks contain no sample event identifiers.
- PASS — targeted dependency review: 73 TypeScript/TSX files, no forbidden cross-domain imports, Base44 imports, unresolved internal imports or dependency cycles. AGENTS.md identical to approved organizer copy. No dedicated automated architecture checker available in this new repository.
- NOT RUN — full server, Clerk, Stripe, event publishing, authorization, browser cross-platform or accessibility regression. The UI explicitly does not make real administration decisions, enforce roles, persist audit records, cascade account restrictions or process payments. Production admin routes show empty unavailable states until secure auth/server integration. They must be protected before deployment with real data.
- Design decision — new admin-specific workspace based on the approved organizer styling; exact admin screenshots were not supplied. Administrative status transitions, reason prompts, and sample metrics are UI concepts for review, not finalized API/database contracts.
