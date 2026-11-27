# Arati Rehab Centre

A Next.js App Router website for Arati Rehab Centre, serving individuals and
families across Odisha, Jharkhand, and Chhattisgarh.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Before sharing changes,
check them with:

```bash
npm run lint
npm run build
```

## Project map

- `src/app/` contains Next.js route entry points, the shared root layout, SEO
  metadata, and global styles.
- `src/components/site/` contains the homepage's reusable visual sections.
- `src/components/contact/` contains the callback dialog, its shared state, and
  the button that opens it.
- `src/content/` contains typed, non-sensitive website copy used by sections.
- `public/` contains static files such as approved logos and photographs.
- `dev.txt` explains the structure, current render/data flow, and planned
  backend flow.

The homepage sections are Server Components. Their copy is imported from
`src/content/home.ts` and passed to the sections that render it. The callback
dialog is interactive, but it is a prototype: its fields are not sent to an
API or stored. It explicitly tells visitors that it is not connected yet.
Secure callback handling, staff login, content management, and donations are
future milestones; sensitive health details must not be collected in a general
marketing form.

Vercel builds and hosts the Next.js application. Pushes to the connected
production branch trigger a new deployment.
