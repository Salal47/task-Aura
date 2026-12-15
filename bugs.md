# Bug inventory and fixes

Scope: Taskora Slate (React/Vite) client and Node/Express Appsail backend. This inventory records issues confirmed from source inspection and the fixes applied in this change. Deployment configuration and live Catalyst table behavior still need confirmation in the Catalyst console.

## Confirmed bugs and fixes

1. **Appsail could not start because its route import pointed to a nonexistent nested path.** `server/index.js` required `./routes/jobRoutes/jobRoutes.js`, while the actual route modules are in `src/Routes`. Updated the entry point to import the real job, bid, and user routers and mount all three.
2. **The Slate client sent API requests to its own origin.** Requests used `import.meta.env.BASE_URL`, which is the Slate asset base and does not identify Appsail. Added `getApiUrl()` backed by `VITE_APPSAIL_URL`; all app API calls now use it. Set this variable to the deployed Appsail service URL in the Slate build/deployment environment. See `client/taskora/.env.example`.
3. **Catalyst token retrieval returned before the token promise resolved.** `GetToken()` was synchronous and returned `undefined` while its `.then()` ran later. It is now async and callers await the access token.
4. **Jobs page refetched on every render and rendered no job cards.** Its effect had no dependency list and its `.map()` callback did not return JSX. Reworked it to fetch once, render `data2`, handle errors/loading, and clean up on unmount.
5. **Job creation used a nonexistent URL and malformed request.** Client posted to `/CreateJobs`, sent a JavaScript object as form-encoded data, and included client supplied identity/irrelevant fields. It now posts JSON to `/CreateJob`; Appsail derives the customer ID from the authenticated Catalyst user.
6. **Job form displayed the wrong fields and values.** Location read `formData.Bid`; duration/start-time fields did not correspond to backend data. Replaced them with supported title, budget, location, and description fields and added required/positive budget input validation.
7. **Bid creation rejected the intended role and inserted an undefined variable.** It denied Workers, read `Job_Title` instead of the route job ID, and inserted `jobData` instead of `bid`. It now authorizes Workers, validates positive `Bid_Amount`, associates the route job ID and current user ID, and inserts the bid.
8. **Bid form payload was discarded and used the wrong content type.** The client sent an object without serialization and did not include the entered amount. It now sends JSON containing `Bid_Amount` and reports success/errors.
9. **Job status was inconsistent and updates wrote the wrong column.** Creation stored `Job_Status`, while cards read `Status`, and status update also wrote `Status`. Cards now read `Job_Status` (with legacy fallback), and update writes the actual `Job_Status` field with accepted-value validation.
10. **Bid acceptance used POST against a job-status URL with an invalid body.** It now uses `PUT /UpdateBIDStatus/:id`, the method and route implemented by the backend, with a JSON `Status` body.
   Accepting a bid now also closes its job through `PUT /UpdateJobStatus/:id`.
11. **Jobs displayed the wrong title/skill data and could crash on absent user/bid state.** Cards now display available job fields, guard local storage parsing, and tolerate absent bid arrays.
12. **Backend user routes referenced missing modules and undeclared variables.** `multer`, `fs`, `app`, and `bucket` were undefined, so loading the router could throw before Appsail started. Removed the broken upload/profile implementation and made the existing user lookup routes use Catalyst's current-user API.
13. **Authentication effect in the Slate layout ran on every render and assumed the Catalyst SDK was always present.** It now runs once, handles missing SDK/auth failures, and saves the authenticated user's details safely.
14. **Status mutation routes lacked role checks.** Job and bid status updates now reject Worker accounts; bid creation rejects non-Workers. These checks enforce role-level access, while the Catalyst deployment should still confirm roles and table permissions.

## Deployment and data assumptions

- Configure `VITE_APPSAIL_URL` in the Slate build environment to the actual Appsail URL. Vite embeds `VITE_*` variables at build time, so rebuild/redeploy Slate after setting it.
- The configured Catalyst Data Store table IDs and the ZCQL table name `Bids` must match the deployed app's schema. Current IDs are retained from the source: Jobs `180620000000021700`, Bids `180620000000022078`.
- `GetJobs` now returns `{ data2, next_token, more_records }`; it still fetches one page of up to 10 jobs. Pagination UI and validation against the live Catalyst schema are not included.
- Job attachments use Catalyst Stratus. Configure the Appsail environment variable `STRATUS_BUCKET_NAME` to an existing bucket, and add a text column named `Resources` to the Jobs Data Store table. The column stores a JSON array of object keys and basic file metadata. Uploads accept up to five JPEG/PNG/GIF/WebP, MP4/WebM, or PDF files, each up to 25 MB. Example environment files are `server/.env.example` and `client/taskora/.env.example`.
- Appsail CORS allows the configured `SLATE_ORIGINS` values (comma-separated); the current Slate origin is in `server/.env.example`. Keep the Appsail deployment environment variable in sync when the Slate domain changes.
- No live deployment or Catalyst credentials were available here, so end-to-end Appsail authentication, table-column compatibility, and Slate-to-Appsail connectivity remain to be checked in the deployed environment.
