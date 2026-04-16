# Hero Lab

This is a separate React + Tailwind + TypeScript sandbox for experimenting with motion-heavy hero concepts.

## Why a separate folder

The main assignment site is a plain HTML/CSS/JS build under:

- `/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/site`

It does **not** currently support:

- React
- TypeScript
- Tailwind CSS
- shadcn-style component structure

So instead of forcing a Framer Motion component into the static site, this sandbox isolates the experiment cleanly.

## Component path

The default shadcn-friendly component path is:

- `/components/ui`

That folder matters because:

- it keeps reusable UI separated from pages
- it matches common shadcn conventions, making future component reuse much easier
- it avoids mixing motion experiments directly into route files

## Files added

- `/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/hero-lab/components/ui/ai-image-generator-hero.tsx`
- `/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/hero-lab/app/demo/page.tsx`
- `/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/hero-lab/app/globals.css`
- `/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/hero-lab/lib/utils.ts`

## Assets

The stock Unsplash placeholders were intentionally replaced with the actual motif SVG set:

- `/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/hero-lab/public/assets/motifs`

## To run

```bash
cd "/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/hero-lab"
npm install
npm run dev
```

Then open:

- `http://localhost:3000/demo`

## Notes

- `framer-motion` and `lucide-react` are required and already listed in `package.json`
- Tailwind 4 is configured through `app/globals.css`
- This is an experiment sandbox, not yet wired into the static assignment pages
