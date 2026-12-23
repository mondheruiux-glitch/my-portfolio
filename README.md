# Mondher Hentati, portfolio

A one-page portfolio where every project is a 3D book. Next.js, Tailwind CSS and Motion, exported as a static site.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `out/`. Upload that folder to any static host. Set `NEXT_PUBLIC_SITE_URL` to the site's address when building, so shared links show the preview image.

## Edit it

| To change | Edit |
| --- | --- |
| Projects, links, results | `lib/projects.ts` |
| About, services, tools, testimonials, contact, Calendly link | `lib/content.ts` |
| Colours and type | the top of `app/globals.css` |
| Book covers | the paintings in `scripts/covers/art/` and the titles in `scripts/covers/render.py`, then `npm run covers -- <id>` (first `pip install -r scripts/covers/requirements.txt`) |
| Motion | shared springs and reveals in `components/motion.tsx`, hero physics in `components/hero.tsx` |

To add a project, add it to `lib/projects.ts` and add a square painting and a title for the same `id`.
