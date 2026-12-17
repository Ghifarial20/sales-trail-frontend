@AGENTS.md

# sales-trail-frontend — web SalesTrail (dev-agent-kit)
<!-- Dimuat di setiap sesi dan subagent: jaga di bawah 100 baris. Alur kerja kit, PRD, dan plan ada di workspace (folder induk). -->

## Stack
- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · shadcn/ui · Node 24 · pnpm
- Data server: TanStack Query + `openapi-fetch` · Lint: ESLint · Test: Vitest + Testing Library, Playwright
- Gaya struktur: feature-based

## Perintah
- Dev: `pnpm dev` (butuh `app-backend` berjalan untuk data)
- Test terdampak (senyap): `pnpm exec vitest related --run --reporter=dot <file>` · E2E: `pnpm test:e2e e2e/<fitur>.spec.ts --reporter=line`
- Test penuh: `pnpm test && pnpm test:e2e` (E2E membangun dan menjalankan aplikasi sendiri; test `@backend` butuh `app-backend`)
- Lint: `pnpm lint` · Format: `pnpm format` · Typecheck: `pnpm typecheck` · Build: `pnpm build`
- Klien API: `pnpm api:generate` (membaca `../app-backend/contracts/openapi.yaml`)
- Komponen UI: `pnpm dlx shadcn@latest add <nama>` · Struktur: `pnpm structure:check` · Audit dependency: `pnpm audit --prod`
- URL dev: http://localhost:3000 — satu-satunya alamat yang boleh dibuka agent lewat Playwright MCP · Akun uji: belum ada

## Peta & struktur
- `docs/CODEMAP.md` (baca dulu) · `docs/STRUCTURE.md` (ditegakkan lewat `.claude/dev-structure.json`) · `docs/adr/`

## Aturan proyek
- Panggil API hanya lewat `src/api/client.ts` dari hook di `features/<fitur>/api/`. Jangan menulis tipe API atau mengedit `src/api/generated/`.
- `/api/*` diteruskan ke `API_URL` oleh Next.js. Nilainya dibaca saat build.
- Tanggal, waktu WIB, angka, dan rupiah hanya lewat `src/shared/lib/format.ts`. Teks UI dalam Bahasa Indonesia.
- Layar Sales mobile-first: 360–430 px tanpa gulir horizontal, tombol utama minimal 44 × 44 px (PLT-001).
- Peta hanya dimuat di halaman yang membutuhkannya dan lewat komponen pembungkus (R-01, R-02).
- Jangan menyimpan token di `localStorage`. Rahasia tidak pernah masuk bundle.
- Conventional Commits (`feat(customers): ...`).
