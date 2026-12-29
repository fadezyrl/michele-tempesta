# Michele Tempesta

Personal brand website for Michele Tempesta, international barber educator. English and Italian single page with work gallery, education, shows, partnerships and enquiry paths.

The original HTML reference lives at `Michele Tempesta _ International Barber Educator.html`. Real photos live in `public/assets/images/` and the course clip in `public/assets/videos/`. Partner logos are currently 150×150 files.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment

No environment variables are required for the current frontend scaffold.

## Structure

- `app/` — layout, page, global styles and design tokens
- `components/sections/` — page sections matching the HTML reference
- `components/site/` — nav, footer, homepage shell, photo placeholders
- `components/providers/` — client language state (EN / IT)
- `lib/copy.ts` — bilingual copy
- `lib/media.ts` — image and video paths used on the page
- `public/assets/images/` — renamed site photos
- `public/assets/videos/` — education course clip

## Language

The site defaults to English. Switch with the **IT** control, or open `/#it`.

## Enquiry flow

Contact paths fill a message that can be copied and pasted into Instagram (`@mitebarber`). There is no backend form yet.
