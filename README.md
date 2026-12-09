# Akash Maddheshiya — QA Portfolio

A cinematic, responsive portfolio for Akash Maddheshiya, QA Tester at Keywords Studios, game tester, and web developer. Built with Next.js static export, React, Framer Motion, and GSAP; designed for GitHub Pages.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Personalize media

- The current portrait is `public/akash-portrait.png`.
- The current CV is `public/Akash-Maddheshiya-CV.pdf`.
- To add the hero video, place an MP4 encoded with H.264 at `public/akash-intro.mp4`, then rebuild. The build detects the file and enables the hero video automatically.
- Recommended video: 1920×1080, 16:9, 10–30 seconds, compressed for web. It autoplays muted and loops; visitors can pause it.
- Certificate cards currently use designed document placeholders because certificate scans were not included. Add scans under `public/certificates/` (PNG or JPG) when available, then wire each image into `components/Certificates/Certificates.jsx`.

## Profile accuracy

Professional experience, education, contact details, project information, and credentials are based on Akash’s supplied CV and existing portfolio. Automation is described at the level currently confirmed by the CV: fundamentals, basic Selenium, automation test-case design, script understanding, and Core Java fundamentals. Add tools or project examples after confirming them.

No academic marks are displayed. The site does not claim web QA or production automation employment; it distinguishes current game QA experience, web development experience, and QA learning areas.

## GitHub Pages

The project exports to `out/`. The production base path is configured as `/AkashMaddheshiya` in `next.config.js`. The included GitHub Actions workflow builds and deploys the static export when pushed to `main`.

For the first deployment, open the repository’s **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions** if it is not already selected.

## Source acknowledgement

The page structure and interaction system are adapted from [Sumit Panchal’s Manual QA Portfolio](https://github.com/lifeofthecoders/Sumit_Panchal_Manual_QA_Portfolio) with the repository owner’s permission. Reference-owner personal copy, photographs, videos, CV, and certificates have been removed from this personalized source package.
