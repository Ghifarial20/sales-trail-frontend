# CODEMAP — app-frontend

Diperbarui: 2026-12-17

| Bagian | File utama | Isi |
|---|---|---|
| Halaman awal | `src/app/page.tsx` | menampilkan status API |
| Health | `src/features/health/` | `useHealth`, `HealthStatus` |
| Klien API | `src/api/client.ts` | `api` |
| Format | `src/shared/lib/format.ts` | rupiah, angka, tanggal, waktu WIB |
| Provider | `src/shared/providers/query-provider.tsx` | TanStack Query |
| Penerusan `/api/*` | `next.config.ts` | ke `API_URL` |
