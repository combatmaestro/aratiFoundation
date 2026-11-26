# Arati Rehab Centre

A Next.js App Router website for Arati Rehab Centre. The first milestone is a
public information page for individuals and families across Odisha, Jharkhand,
and Chhattisgarh.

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

- `src/app/page.tsx` defines the home page and its content.
- `src/app/globals.css` contains the design tokens, layout, and responsive styles.
- `src/app/layout.tsx` defines the shared HTML shell and page-level SEO metadata.
- `public/` is for static files such as approved logos and photographs.

The service cards and the “what to expect” steps are plain data arrays near the
top of `page.tsx`. The page maps those arrays into semantic HTML, so the content
can be adjusted without duplicating markup for each card.

## How data moves today

When a visitor opens `/`, the Next.js App Router resolves `src/app/page.tsx`.
`Home` is a server component: Next.js renders its HTML on the server and sends
the finished page to the browser. The browser does not request the service
cards from an API or database; their content is currently part of the website
source. This keeps the public page fast and avoids adding client-side code
where no interaction is needed.

The current page does **not** yet submit callback requests, book appointments,
manage content, or accept donations. The contact section is intentionally
transparent that contact details are still to be confirmed; it does not pretend
that a form has been sent.

## Planned data flow

Once the centre's public contact details and backend provider are confirmed, a
callback request can follow this path:

1. A visitor submits a minimal form in the browser.
2. A Next.js server route validates the input; the browser never connects
   directly to the database.
3. The server stores only the fields needed for staff follow-up.
4. An authenticated staff inbox reads and updates that request.

We should not ask for medical history or sensitive treatment details on a
marketing form. Appointment enquiries can initially request a preferred
callback time, with staff confirming it manually. Donations should be handled
by a trusted payment provider rather than storing card details in this app.

## Build sequence

1. Confirm public contact details, centre locations, approved descriptions, and
   brand assets.
2. Complete marketing pages and SEO, including the live domain, sitemap, and
   accurate location information.
3. Add a privacy-conscious callback/appointment enquiry flow and its backend.
4. Add staff authentication and an enquiry inbox.
5. Connect donations through the chosen payment provider.
6. Add Odia and Hindi content when reviewed translations are ready.
