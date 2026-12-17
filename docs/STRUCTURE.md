# Struktur: feature-based

```
src/
├── app/                 # rute, layout, globals.css; halaman tipis yang merangkai fitur
├── features/<fitur>/    # api/ (hook TanStack Query), components/, lib/, *.test.tsx
├── shared/              # ui/ (shadcn), lib/, providers/, hooks/, components/
└── api/client.ts        # klien bertipe; api/generated/ hasil generate
e2e/<fitur>.spec.ts      # Playwright, dijalankan di lebar 390 dan 1280 px
scripts/                 # alat pengembangan
```

- Nama fitur sama dengan modul backend. `shared/` hanya untuk kode yang dipakai lebih dari satu fitur.
- `scripts/check-structure.mjs` adalah salinan dari kit di workspace agar bisa dipakai CI.
