# KARTHICK — Creative Developer Portfolio

A dark editorial developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Three.js**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalize Your Assets & Details

Everything unknown or not present in the local workspace is intentionally kept configurable rather than invented:

1. **Profile / Sticker Image**:
   Place your actual sticker image at:
   `public/images/karthick-profile.png`
   The cinematic intro automatically samples pixels from this image and morphs the particles into your real sticker (falling back gracefully to a geometric **KV** monogram crest until added).

2. **Resume PDF**:
   Place your resume PDF at:
   `public/resume/karthick-resume.pdf`

3. **Social Links, Experience & Contact Endpoint**:
   Edit `src/config/siteConfig.js` (and copy `.env.example` to `.env` for `VITE_CONTACT_ENDPOINT` / `VITE_CONTACT_ACCESS_KEY`) to add:
   - GitHub, LinkedIn, Instagram, and Email
   - Exact dates, summary, responsibilities, and technologies for **Media Wave Technologies**
   - Contact form submission endpoint (Formspree, Web3Forms, or custom API)

4. **Featured Project Links**:
   Edit `src/data/projectsData.js` to add exact GitHub repository URLs or live demo URLs for the four featured projects.
