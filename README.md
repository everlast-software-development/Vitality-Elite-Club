# Vitality Elite Club

Premium IV NAD+, wellness and longevity website. Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

The full design brief lives in [docs/BRIEF.md](docs/BRIEF.md).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `src/app` — routes and layout (fonts, metadata, global styles)
- `src/components` — reusable UI components
- `src/data` — treatment, membership and FAQ content

## Design tokens

Defined in `src/app/globals.css` and available as Tailwind utilities:

| Token    | Hex     | Example class    |
| -------- | ------- | ---------------- |
| ivory    | #F5F2EC | `bg-ivory`       |
| beige    | #E8E1D7 | `bg-beige`       |
| charcoal | #252622 | `text-charcoal`  |
| olive    | #858775 | `text-olive`     |
| taupe    | #B6A895 | `border-taupe`   |

Fonts: Cormorant Garamond (`font-serif`, headlines) and Inter (`font-sans`, body and navigation).
