# Twin Cycles — 3D Engine Showcase

An interactive, scroll-driven product showcase for high-performance V-twin motorcycle engines. Built with React 19, Three.js, and GSAP, it features a mechanically realistic engine that animates as you scroll and a cinematic "Add to Cart" experience.

---

## Features

### 3D Engine Model
- Procedurally built V-twin engine with accurate slider-crank kinematics
- Pistons continuously reciprocate with physically correct motion (connecting rods, wrist pins, crankshaft rotation)
- 270° cutaway arc always faces the camera so internals are always visible
- PBR materials — aluminium castings, steel crankshaft, clearcoat valve covers, spark plugs, exhaust headers

### Scroll Choreography (GSAP ScrollTrigger)
- **Hero → Anatomy**: cylinder heads lift open, exposing the combustion chambers
- **Anatomy → Specs**: barrel sleeves rise, revealing the full piston assemblies
- **Specs entry**: engine smoothly fades and exits upward so it never overlays the specs content
- Fully scrub-able — works in both directions

### Add to Cart Animation
1. Crate materialises around the live 3D engine
2. Engine sinks into the crate (scale + fade)
3. Crate shakes shut, then arcs in a parabolic flight to the cart button
4. Cart icon bumps, badge count appears, cart drawer slides open
5. A fresh engine rises up from below to restock the display

### Cart Drawer
- Slides in from the right with a spring-eased animation
- Inset from the decorative frame bars so it's never clipped
- Shows item thumbnail, price, quantity, and a running total
- "Confirm Purchase Order" button triggers a styled checkout flow

### Mobile Responsive
- Hamburger nav with animated dropdown
- Single-timeline scroll animation on mobile (no parallax)
- Three.js canvas shadows and DPR scaled for performance

---

## Tech Stack

| Layer | Library |
|---|---|
| UI Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| 3D Rendering | Three.js + `@react-three/fiber` + `@react-three/drei` |
| Animation | GSAP 3 + ScrollTrigger |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Type-check without emitting
npm run lint

# Production build
npm run build

# Preview the production build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── ThreeEngine.tsx      # Procedural V-twin engine — geometry, kinematics, render loop
│   ├── HeroSection.tsx      # Landing section with stats and CTA
│   ├── AnatomySection.tsx   # Engine breakdown callouts
│   ├── SpecsSection.tsx     # Technical specifications table
│   ├── InquirySection.tsx   # Contact / order inquiry form
│   ├── Header.tsx           # Fixed nav with mobile hamburger
│   └── CartDrawer.tsx       # Slide-in cart panel
├── App.tsx                  # GSAP scroll setup, cart logic, crate animation
├── index.css                # Tailwind base + custom keyframes
└── types.ts                 # Shared Product type
```

---

## How the Animation System Works

The engine and the scroll system share a single `phaseRef` object instead of React state, so scroll-driven updates never cause re-renders:

```
GSAP ScrollTrigger
  └─ mutates phaseRef.current.head / .piston
       └─ Three.js useFrame loop reads it every frame
            └─ lerps engine geometry toward target phase
```

The cart animation uses a separate `engineFxRef` layer so pack/restock tweens never interfere with the scroll-driven `engineInnerRef` layer.

---

## License

MIT
