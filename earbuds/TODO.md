 TODO — Backend + Admin + Vercel

- [x] Create backend folder structure for Vercel serverless functions
  - [x] Add backend/api/admin/login
  - [x] Add backend/api/admin/me
  - [x] Add backend/api/admin/summary
- [x] Add backend/api/admin/logout


- [x] Create admin UI pages in React
  - [x] Add src/pages/Admin.tsx (protected)
  - [x] Add src/pages/AdminLogin.tsx

- [x] Wire /admin route in existing Vite SPA
  - [x] Update src/App.tsx to render /admin based on window.location.pathname

- [x] Add API client utilities
- [x] Add src/utils/api.ts (fetch wrapper + JWT)

- [x] Add Vercel configuration
  - [x] Add vercel.json rewrites for /api/* to backend/api/*

- [x] Add environment variables example
  - [x] Add .env.example
- [ ] Update package.json scripts if needed
- [ ] Smoke test locally (dev + build)
- [ ] Final checklist for Vercel deploy compatibility

