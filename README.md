# Shrikar Bende Portfolio

A static portfolio adapted from the supplied layout. Open the folder with a local HTTP server, for example `python -m http.server 8000`, then visit `http://localhost:8000/`.

## Media
Replace the SVG files in `images/` with your artwork, or update the corresponding image src attributes to use JPG, PNG or WebP.

- `images/portrait.svg`
- `images/cyberguard-x.svg`
- `images/bail-intelligence.svg`
- `images/echovision.svg`

Project pages live in `work/`. The resume download is `Shrikar_CV.pdf`.

## Deployment
The SEO files assume `https://shrikarbende.github.io/`. Update CNAME, robots.txt and sitemap.xml for your actual deployment. For a GitHub Pages default github.io address, remove CNAME; it is only needed for a custom domain.

Project detail links lead to local pages. Repository-specific URLs and publication or certificate URLs were not supplied, so the site does not invent them.


## Shared interactions and media

All HTML pages load `agent.js` and `js/pen-transition.js`. The home page loads the intro, live portrait, sound-reactive score and main interaction controller. The CV loads its turntable, hover previews and stat cubes. Work pages use the case-study controller, and research pages use the writing controller.

The included media are generated placeholders. To personalize them, replace these files or update the corresponding paths.

- `images/portrait.svg` — square About portrait
- `images/portrait-face.svg` and `images/portrait-face-mask.svg` — 25 × 14 pose sheet and soft face mask for the live portrait
- `images/cyberguard-x.svg`, `images/bail-intelligence.svg`, `images/echovision.svg` — project screenshots
- `cv/clips/cyberguard-x.webm`, `cv/clips/bail-intelligence.webm`, `cv/clips/echovision.webm` — hover clips, with matching .jpg posters
- `cv/turntable/frame-*.svg` — CV portrait turntable frames
- `media/ambient.m4a` — optional locally generated ambient score

The live portrait requires a matching pose sheet and mask for your photo. The original owner's portrait, clips and audio were intentionally excluded. The chat route `/api/chat` still needs a deployed backend to return replies. Local file previews cannot serve that route.
