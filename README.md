# Muhammad Arsalan — Personal Portfolio

A personal backend developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Add a New Project

All projects live in one file: **`data/projects.json`**.  
The **Selected Work** grid, **All / Laravel / .NET** filter counts, and **`/projects/[slug]`** case study pages are generated automatically from this file.

1. Place your cover image (and any extra screenshots) inside `public/images/projects/`, for example:
   `public/images/projects/my-new-project.jpg`
2. Open `data/projects.json` and append a new object inside the JSON array:

```json
{
  "title": "Your Project Title",
  "slug": "your-project-slug",
  "shortDescription": "One-line summary shown on the project card and case study header.",
  "coverImage": "/images/projects/my-new-project.jpg",
  "tags": ["Laravel", "MySQL", "REST API"],
  "stack": "laravel",
  "type": "employment",
  "overview": "Detailed overview of what the system does and why it was built.",
  "role": "Your specific responsibilities in this project.",
  "features": [
    "Key feature 1",
    "Key feature 2"
  ],
  "techStack": ["PHP", "Laravel", "MySQL"],
  "challengesAndSolutions": [
    {
      "challenge": "Technical bottleneck or requirement you faced.",
      "solution": "How you designed and implemented the solution."
    }
  ],
  "screenshots": [
    {
      "src": "/images/projects/my-new-project.jpg",
      "alt": "Screenshot description",
      "caption": "Optional caption shown under the image."
    }
  ]
}
```

### Field Reference
- **`stack`**: `"laravel"` or `"dotnet"` (controls the filter toggle and badge)
- **`type`**: `"employment"`, `"freelance"`, or `"personal"` (controls the label on the card)
- **`slug`**: URL-friendly unique ID (generates `/projects/<slug>`)
- **`date`**: Optional. Use a verified display date.
- **`githubUrl` / `liveDemoUrl`**: Optional. Omit or remove the key if a project has no public repo or live link.

---

## Profile, CVs, and Contact Form

- Update professional details and role start dates in `src/data/profile.ts`. Experience labels use completed calendar months in the Islamabad time zone. Update the detailed skills and homepage highlights in `src/data/skills.ts`.
- Keep the public CV filenames when replacing the PDFs:
  - `public/cv/Muhammad-Arsalan-Laravel-CV.pdf`
  - `public/cv/Muhammad-Arsalan-DotNet-CV.pdf`
- Update each CV’s revision in `src/data/profile.ts` to the first eight characters of its new SHA-256 hash. Download and preview links use that revision to fetch the new file.
- Configure the site domain in `profile.links.portfolio`. The metadata, robots file, and sitemap use that value.
- With no Web3Forms key, the contact form offers Gmail and the visitor’s default mail app. To enable direct sending, get an access key from [Web3Forms](https://web3forms.com) and set `NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local` or the hosting environment.

---

## Deploy for Free (Vercel or Netlify)

### Option A: Vercel (Recommended for Next.js)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import your repository.
4. Keep the default **Next.js** framework settings and click **Deploy**.

### Option B: Netlify
1. Push this folder to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) and sign in with GitHub.
3. Click **Add new site → Import an existing project** and select your repo.
4. Netlify automatically detects Next.js (`npm run build`). Click **Deploy site**.
