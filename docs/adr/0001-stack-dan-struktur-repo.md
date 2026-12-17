# ADR 0001: Stack dan struktur repo

Tanggal: 2026-12-17 · Status: diterima

## Konteks
PRD SalesTrail menetapkan satu aplikasi Next.js responsif untuk semua peran, dengan layar Sales mobile-first.

## Keputusan
- Next.js 16 App Router, Tailwind 4, shadcn/ui (kode komponen milik repo, mudah disesuaikan dengan desain).
- TanStack Query + `openapi-fetch`, dengan tipe dari kontrak backend.
- `/api/*` diteruskan ke backend oleh Next.js, sehingga cookie sesi satu origin dan CORS tidak diperlukan.
- Struktur feature-based.

## Konsekuensi
- `API_URL` dibaca saat build, jadi tiap lingkungan butuh build sendiri atau penerusan di reverse proxy.
- CI repo ini tidak menjalankan test `@backend`.
