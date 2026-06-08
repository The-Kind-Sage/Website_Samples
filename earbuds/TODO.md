# TODO — Backend + Admin + Vercel

- [ ] Create backend folder structure for Vercel serverless functions
  - [ ] Add backend/api/admin/login
  - [ ] Add backend/api/admin/me
  - [ ] Add backend/api/admin/summary
- [ ] Create admin UI pages in React
  - [ ] Add src/pages/Admin.tsx (protected)
  - [ ] Add src/pages/AdminLogin.tsx
- [ ] Wire /admin route in existing Vite SPA
  - [ ] Update src/App.tsx to render /admin based on window.location.pathname
- [ ] Add API client utilities
  - [ ] Add src/utils/api.ts (fetch wrapper + JWT)
- [ ] Add Vercel configuration
  - [ ] Add vercel.json rewrites for /api/* to backend/api/*
- [ ] Add environment variables example
  - [ ] Add .env.example
- [ ] Update package.json scripts if needed
- [ ] Smoke test locally (dev + build)
- [ ] Final checklist for Vercel deploy compatibility

