# Nirmal Patel — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. All content lives in `data/profile.ts`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add a certificate

1. Put the image in `public/certificates/` (e.g. `my-cert.jpg`).
2. Add one entry to `certificates` in `data/profile.ts`:

```ts
{ title: "My Certificate", issuer: "Issuer", year: "2025", image: "/certificates/my-cert.jpg" },
```

_Full deployment guide is added in Phase 4._
