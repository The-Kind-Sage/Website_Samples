# TODO - PostgreSQL integration

- [ ] Add `pg` dependency
- [ ] Create `backend/db.ts` with a `Pool` using `process.env.DATABASE_URL`
- [ ] Update `backend/api/admin/summary.ts` to persist summary to Postgres and return saved/latest row
- [ ] Install dependencies (`npm install`)
- [ ] Run `npm run build`
- [ ] Verify via curl:
  - [ ] POST /api/admin/login returns token (happy + wrong creds)
  - [ ] GET /api/admin/me with token
  - [ ] GET /api/admin/summary with token returns DB-backed data
- [ ] Verify frontend: open `/admin`, login, confirm Summary renders
