# Wasilo Digital website

Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, next-themes (light/dark).

## Run

```bash
npm install
cp .env.example .env.local   # set your WhatsApp number and email
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit

- `lib/data.ts` holds all copy: niches, services, pricing, projects, testimonials, systems, FAQ.
- `app/globals.css` holds the light and dark colour tokens (`:root` and `.dark`).
- `app/api/contact/route.ts` receives the contact form. Add email or database delivery where the TODO is.
- Project screenshots: put images in `public/projects/` and set `image: "/projects/name.png"` (and `url`) in `lib/data.ts`.
