# Anugraha PJ — Portfolio

Personal portfolio of Anugraha PJ, B.Tech CSE (AIML) student at SRM University.

**Stack:** React, TypeScript, Vite, Tailwind CSS, Lucide icons. Fonts are self-hosted.

## Run locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and build into dist/
npm run preview   # serve the production build
```

## Add the resume

Save the PDF as `public/Anugraha_PJ_Resume.pdf`, then rebuild (or restart `npm run dev`).
The **Download Resume** button appears only when that file exists.

## Update content

| What | File |
| --- | --- |
| Name, introduction, about, contact | `src/data/profile.ts` |
| Skills | `src/data/skills.ts` |
| Projects and the in-progress project | `src/data/projects.ts` |
| Internships (add `points`), education, certificates | `src/data/background.ts` |
| Page title and search description | `index.html` |

Screenshots go in `public/projects/`.

## Project structure

```text
src/
  components/   Header, ProjectCard, ErrorBoundary, shared UI
  sections/     one file per page section
  data/         all editable content
public/projects/  screenshots
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. At vercel.com choose **Add New → Project** and import the repository.
3. Keep the detected Vite settings (build `npm run build`, output `dist`) and click **Deploy**.
4. Optional: add a custom domain under **Project → Settings → Domains**.

Later pushes redeploy automatically. After the first deploy, add
`<meta property="og:url" content="https://your-address">` to `index.html`.
