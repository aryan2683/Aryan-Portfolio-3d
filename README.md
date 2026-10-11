# Aryan Singhal - 3D Portfolio

A production-style personal portfolio built with React, TypeScript, Three.js, React Three Fiber, and GSAP.

This project highlights:
- A 3D interactive tech stack section
- Smooth scroll and transition effects
- Project carousel covering LLM security, RAG and iOS work
- Focused sections for profile, experience, and contact

## Live Preview

- Local: `http://localhost:4173/`
- GitHub Pages (after deploy): `https://aryan2683.github.io/Aryan-Portfolio-3d/`

## Product Flow

```mermaid
flowchart LR
  A[Landing] --> B[About]
  B --> C[What I Do]
  C --> D[Career]
  D --> E[My Work Carousel]
  E --> F[Tech Stack 3D]
  F --> G[Contact]
```

## Dashboard-Like Interaction Sequence

```mermaid
sequenceDiagram
  participant U as User
  participant N as Navbar
  participant S as Scroll Engine
  participant V as Section Views
  participant W as Work Carousel
  participant T as TechStack 3D

  U->>N: Click nav item
  N->>S: scrollTo(section)
  S->>V: Activate section animation

  U->>W: Next / Prev project
  W->>V: Render selected project details

  U->>T: Move pointer / hover
  T->>T: Physics + texture response

  U->>V: Open resume / links
```

## Core Sections

- **Landing**: Intro headline and role identity
- **About**: Short professional summary
- **What I Do**: Capability cards for LLM security, data and evaluation, and product engineering
- **Career**: Timeline-based role and impact overview
- **My Work**: 4 featured projects (LangProtect, AI Avatar, LangTalk, SmartGen Energy)
- **Tech Stack**: Interactive 3D scene with Swift and ML branding
- **Contact**: Direct links for LinkedIn and Email

## Tech Stack

- React 18
- TypeScript
- Vite
- Three.js
- @react-three/fiber
- @react-three/drei
- @react-three/rapier
- GSAP + ScrollTrigger/ScrollSmoother
- react-icons

## Run Locally

```bash
npm install
npm run dev -- --host 0.0.0.0 --port 4173
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

Deployment is automated through GitHub Actions using:
- `.github/workflows/deploy-pages.yml`

On push to `main`, the workflow:
1. Installs dependencies
2. Builds the app
3. Publishes `dist/` to GitHub Pages

## Project Structure

```text
.
├── public/
│   ├── images/
│   ├── models/
│   └── draco/
├── src/
│   ├── components/
│   │   ├── Character/
│   │   ├── styles/
│   │   └── *.tsx sections
│   ├── context/
│   ├── data/
│   └── main.tsx
├── .github/workflows/deploy-pages.yml
├── index.html
├── vite.config.ts
└── package.json
```

## Notes

- Optimized for desktop and responsive mobile layouts
- Heavy 3D bundles may show chunk-size warnings in production builds
- Current implementation prioritizes visual fidelity and interaction smoothness
