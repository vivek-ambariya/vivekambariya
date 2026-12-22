# Vivek Ambariya — Portfolio

**Live Site:** [https://vivekambariya.vercel.app/](https://vivekambariya.vercel.app/)

Interactive developer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and a custom **WebGL** fluid-smoke entry experience.

---

## Highlights

- **WebGL Smoke Entry Gate (`SmokeEntryGate`)**: Interactive Navier–Stokes fluid-smoke simulation over the wordmark on initial load, with pointer wind turbulence and a `View work →` entry trigger.
- **Pinned Scroll Choreography (`IntroCover`, `HeroSection`, `useHeavyScroll`)**: Weighted wheel smoothing and sticky scroll-pinned intro and hero sections (`systems / code / git` word cycling + 2-scroll hero hold).
- **Flagship Interactive Showcases**:
  - **WORKIZO** (`WorkizoShowcase`): 5-stage scroll-driven breakdown of the real-time home-services marketplace (Django Channels WebSockets, JWT role gate, OpenCV + EasyOCR identity check, Razorpay verification).
  - **PixelProof** (`PixelProofShowcase`): 5-stage computer-vision authenticity pipeline (CLIP, Grad-CAM heatmaps, EXIF/metadata forensics, multi-model inference).
- **3D Case Stack (`CaseStackScroll`)**: Perspective-projected card stack with wheel, drag, swipe, keyboard, and hover-lift inspection across 14 live project screenshots (`WORKIZO`, `ReLoop`, `PixelProof`, `Daily Brew`, `free-llm-api-hub`, `AIRINDEX`, `BOXY`, `Cattle Vision`, and more).
- **Selected Work, Skills & Contact**: Categorized engineering stack, shipped repositories, and contact links.

---

## Tech Stack

| Layer | Tools |
| :--- | :--- |
| Framework | React 19, TypeScript 5.7 |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge` |
| Animation & Graphics | GSAP 3.12, custom WebGL 1/2 half-float fluid solver |
| Icons | `lucide-react` |

---

## Project Structure

```text
design-v2/
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   └── uploads/
│       └── projects/          # 1280x800 WebP screenshots for CaseStackScroll
└── src/
    ├── App.tsx                # Root layout, scroll progress, and section pinning
    ├── main.tsx
    ├── index.css              # Design tokens, animations, and responsive rules
    ├── data/
    │   └── portfolio.ts       # Stats, Workizo/PixelProof steps, projects, skills
    ├── hooks/
    │   └── useHeavyScroll.ts  # Smooth weighted wheel-scroll handler
    └── components/
        ├── Navbar.tsx
        ├── IntroCover.tsx
        ├── HeroSection.tsx
        ├── StatsAndClaim.tsx
        ├── WorkizoShowcase.tsx
        ├── PixelProofShowcase.tsx
        ├── SelectedWork.tsx
        ├── SkillsAndBackground.tsx
        ├── ContactFooter.tsx
        └── ui/
            ├── smoke-entry-gate.tsx
            └── case-stack-scroll.tsx
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:5173)
npm run dev

# Type-check and build for production
npm run build

# Preview production bundle locally
npm run preview
```

---

## Deployment

Deployed on Vercel at [https://vivekambariya.vercel.app/](https://vivekambariya.vercel.app/) from the `main` branch of [`vivek-ambariya/vivekambariya`](https://github.com/vivek-ambariya/vivekambariya).
