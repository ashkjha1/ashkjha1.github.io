# `>_` Ashish Kumar Jha — Portfolio

Source code for my portfolio website: **[ashkjha1.github.io](https://ashkjha1.github.io)**

## Pages

| Page | Route | Source |
| --- | --- | --- |
| Home | [`/`](https://ashkjha1.github.io/) | `app/page.tsx` |
| Projects | [`/projects`](https://ashkjha1.github.io/projects) | `app/projects/page.tsx` |
| About | [`/about`](https://ashkjha1.github.io/about) | `app/about/page.tsx` |
| Skills | [`/skills`](https://ashkjha1.github.io/skills) | `app/skills/page.tsx` |
| Contact | [`/contact`](https://ashkjha1.github.io/contact) | `app/contact/page.tsx` |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static export)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com), with dark and light themes
- [GitHub Pages](https://pages.github.com), deployed with GitHub Actions

## Running locally

Requires Node.js and [pnpm](https://pnpm.io) 11.

```bash
pnpm install
```

```bash
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands:

- `pnpm lint` runs ESLint
- `pnpm build` writes the static site to `out/`

## Project structure

```text
app/
├── components/Nav.tsx   # Navigation and theme toggle
├── data.ts              # Portfolio content and links
├── globals.css          # Theme colors and global styles
├── layout.tsx           # Fonts, shared layout, footer
└── <route>/page.tsx     # One folder per page
public/                  # Static files, including the downloadable resume
.github/workflows/       # GitHub Pages deployment
```

## Updating the site

- **Content and links:** start in `app/data.ts`; page-specific text is in each `page.tsx`.
- **Colors:** edit the CSS variables in `app/globals.css`.
- **Resume:** replace `public/Ashish_Kumar_Jha_AI_Engg_Resume.pdf`. Everything in `public/` is published, so use a copy without private details.

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.

## License

[MIT](LICENSE)
