# 改善 Ashish Kumar Jha — Portfolio

Source code for my portfolio website: **[ashkjha1.github.io](https://ashkjha1.github.io)**

## Layout

One scrolling page with four sections: [About](https://ashkjha1.github.io/#about), [Projects](https://ashkjha1.github.io/#projects), [Skills](https://ashkjha1.github.io/#skills) and [Contact](https://ashkjha1.github.io/#contact). The old `/about`, `/projects`, `/skills` and `/contact` addresses forward to their section.

The design is an ink painting with a day and a night theme.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static export)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com), with day and night themes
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
├── components/Nav.tsx   # Header, section tabs and theme toggle
├── components/ink/      # Sections of the page
├── data.ts              # Portfolio content and links
├── fonts.ts             # Fonts
├── ink.css              # Theme colors and page styles
├── layout.tsx           # Shared layout and footer
└── page.tsx             # The home page
public/ink/              # Day and night paintings
public/                  # Static files, including the downloadable resume
.github/workflows/       # GitHub Pages deployment
```

## Updating the site

- **Content and links:** start in `app/data.ts`; headings and section text are in `app/page.tsx`.
- **Colors:** edit the CSS variables in `app/ink.css`.
- **Resume:** replace `public/Ashish_Kumar_Jha_AI_Engg_Resume.pdf`. Everything in `public/` is published, so use a copy without private details.

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.

## License

[MIT](LICENSE)
