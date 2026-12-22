# Shrikar Bende | Portfolio

I build AI tools designed to be trusted in production.

A responsive personal portfolio featuring selected projects, research publications, certifications, an interactive CV, and a portfolio assistant.

**Live site:** [shrikarbende.vercel.app](https://shrikarbende.vercel.app/)

## Features

- Animated homepage with project previews and a personal portrait
- Project case studies with repository links and editorial layouts
- Research and credential pages with reading progress
- Interactive CV with project previews, print support, and PDF download
- Floating portfolio assistant with quick prompts, retry handling, and English voice controls where supported
- Light and dark themes, responsive layouts, and page transitions

## Selected projects

| Project | Details |
| --- | --- |
| CyberGuard X |   [GitHub](https://github.com/ShrikarBende/CyberGuard-X) |
| AI-Based Bail Decision Intelligence System |  [GitHub](https://github.com/ShrikarBende/AI-Based-Bail-Decision-Intelligence-Systems-for-Indian-High-Courts) |
| Echo Vision | [GitHub](https://github.com/ShrikarBende/Intelligent-Ultrasonic-Glasses-for-Enhanced-Blind-Navigation) · [IEEE Xplore](https://ieeexplore.ieee.org/document/11323794) |

## Project structure

```text
index.html             Homepage
style.css              Shared homepage styles
main.js                Homepage interactions
intro.js               Intro animation
agent.js               Portfolio assistant interface
api/chat.js            Vercel chat function
cv/                    Interactive CV and media
work/                  Project pages
writing/               Publications and credentials
css/                   Shared case study and assistant styles
js/                    Page transitions and case study interactions
images/                Portrait and project artwork
fonts/                 Local font files
media/                 Audio assets
Shrikar_CV.pdf         Downloadable resume
```

## Local preview

From the repository folder, start a static preview with Python:

```powershell
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). A static server serves the pages and media. Chat replies require the serverless route.

To preview with the Vercel function, use the Vercel CLI:

```powershell
vercel dev
```

Open the local URL printed by the CLI. The chat function uses the configured `GEMINI_API_KEY` environment variable.

## Deployment

The site is deployed on Vercel. Changes pushed to the connected `main` branch can trigger a deployment.

The current `CNAME`, `robots.txt`, and `sitemap.xml` reference `shrikarbende.github.io`. Update the relevant SEO URLs if the Vercel address is your preferred public domain.

## Media and resume

- Homepage portrait: `images/shrikar-portrait.webp`
- Project covers: `images/cyberguard-x.svg`, `images/bail-intelligence.svg`, `images/echovision.svg`
- CV previews: `cv/clips/cyberguard-x.webm`, `cv/clips/bail-intelligence.webm`, `cv/clips/echovision.webm`
- CV turntable frames: `cv/turntable/`
- Resume download: `Shrikar_CV.pdf`

## Contact

- Email: [shrikarbende@gmail.com](mailto:shrikarbende@gmail.com)
- [GitHub](https://github.com/ShrikarBende)
- [LinkedIn](https://linkedin.com/in/shrikar-bende)
