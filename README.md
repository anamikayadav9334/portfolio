# Anamika Yadav — Portfolio

Single-page portfolio built with Next.js (App Router) + TypeScript, Tailwind CSS, Framer Motion and react-icons. Dark "Forest & Gold" theme. Static, no backend.

**All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Components only read from it, so you never need to touch layout code to update the site. An empty string (`""`) hides that link/button or shows a placeholder.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — run before pushing big changes
```

## How to update

| Task | What to do |
|---|---|
| **Add a video** | Upload to YouTube (Unlisted) or Loom → paste the URL into that project's `videoUrl` → push. A local file also works: put `demo.mp4` in `public/videos/` and set `videoUrl: "/videos/demo.mp4"`. |
| **Add a project** | Add an object to `projects`. Set `featured: true` to show it as a big card. Add `metric` for a gold badge. |
| **Add a certification** | Add an object to `achievements` (`icon`, `title`, `issuer`, `date`, `url`). The grid handles any number. |
| **Add photos** | Put `photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg` in `public/photos/`, then set `profile.photos` to `["/photos/photo-1.jpg", "/photos/photo-2.jpg", "/photos/photo-3.jpg"]`. Until then the carousel shows gold "AY" placeholder slides. |
| **Add / change resume** | Put the PDF at `public/resume.pdf` and set `profile.resumeUrl: "/resume.pdf"`. Resume buttons stay hidden while it's empty. |
| **Social links** | Edit `profile.links` (`linkedin`, `leetcode`, `github`, `email`). Empty = icon hidden. |
| **New skill icon** | Add the react-icons component to [`src/components/icons.tsx`](src/components/icons.tsx) and reference its key in `skills`. |

Colours are defined only in [`tailwind.config.ts`](tailwind.config.ts) (`forest-*`, `gold`, `gold-dim`).

## Deploy (Vercel)

1. Go to [vercel.com](https://vercel.com) → sign in with GitHub → **Add New → Project** → import `portfolio` → **Deploy** (Next.js is auto-detected).
2. Rename the project in **Settings → General** for a clean URL (note: `anamika-yadav.vercel.app` is already taken by someone else — live at `portfolio-9y9s.vercel.app`; to use a nicer free subdomain, add it under Settings → Domains and update the resume link).
3. The site uses Vercel's production URL automatically for SEO, sitemap and social previews. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://anamikayadav.dev`) in **Settings → Environment Variables** and redeploy.
4. Every push to `main` auto-deploys; pull requests get preview URLs.
5. **Custom domain (optional):** Vercel → Project → Settings → Domains → add e.g. `anamikayadav.dev` and set the DNS records shown. HTTPS is automatic.

## Structure

```
src/app/         layout, page, globals.css, sitemap, robots, icon, OG image (generated)
src/components/  Navbar, Hero, PhotoCarousel, Skills, Experience, Projects,
                 ProjectCard, ProjectVideo, Achievements, Contact, Footer, SectionHeading
src/data/        portfolio.ts  ← edit this
public/          photos/, videos/, resume.pdf
```
