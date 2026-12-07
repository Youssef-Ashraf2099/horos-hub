# HOROS Hub (`horos-hub`)

Portfolio and technical documentation website for the **HOROS Framework** (*Smart Cyber-Defense & Autonomous Safe Recovery for Autonomous Robots*).

- **Live URL:** https://horos-hub.vercel.app/
- **Main Framework Repo:** https://github.com/Youssef-Ashraf2099/horos_framework

## Tech Stack
- **Astro 7** (Static site generation, zero-JS default islands)
- **Tailwind CSS v4** (`@tailwindcss/vite`, dark/light mode)
- **KaTeX** (`katex` + `remark-math` + `rehype-katex` for static math rendering)
- **SEO & Sitemap** (Custom `sitemap.xml`, Open Graph, Twitter Card, JSON-LD `SoftwareApplication` + `TechArticle`, `llms.txt` / `llms-full.txt`, IndexNow)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)
Push to `main`. Vercel's GitHub integration automatically builds `./dist` and deploys to `https://horos-hub.vercel.app/`. The `.github/workflows/deploy.yml` workflow pings IndexNow after each push to `main`.
