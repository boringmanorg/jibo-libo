# What is left here
- The staff console (/admin, /admin-login, /check-in, /guest-portal) was deleted on 3 Dec 2026 (owner): bookings, enquiries, PMS and the channel manager run in ZimmerStack. Old console addresses 301 to the home page from `src/data/legacyRedirects.ts`.
- Only the server helpers still used by guest pages remain (`public.functions.ts`, `adminAuthConfig.functions.ts`, `serviceClient.server.ts`). Do not rebuild console screens here; `getServiceClient()` always returns null because the site runs without a database.
