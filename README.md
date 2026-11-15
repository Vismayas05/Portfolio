# Vismaya Orbit // 3D Developer Portfolio

A bespoke, handcrafted 3D celestial developer portfolio for **Vismaya S** (Full Stack Developer & AI Engineer), built with a cosmic universe design aesthetic in warm ivory, espresso brown, champagne gold, and muted bronze.

## Tech Stack
- **Framework & Tooling:** React 18, Vite 5
- **3D Graphics & Canvas:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation & Transitions:** GSAP, R3F `useFrame` physics
- **Styling & Design System:** Tailwind CSS, PostCSS, Custom Editorial Typography (Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono)
- **Icons:** Lucide React

## Color Palette
| Color | Hex | Role |
| :--- | :--- | :--- |
| **Warm Ivory** | `#F4EBDD` | Primary typography highlights, light accents |
| **Espresso Brown** | `#34251F` / `#120B08` | Deep luxury cosmic backdrop |
| **Champagne Gold** | `#C4A477` | Orbital rings, stellar highlights, interactive states |
| **Muted Bronze** | `#9B7560` | Ecliptic paths, secondary accents, atmospheric glows |

## Folder Structure
```
vismaya-orbit/
├── public/
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── CelestialCore.jsx      # Multi-layered central celestial body
│   │   │   ├── OrbitalRings.jsx       # Multi-axial planetary orbits & satellite nodes
│   │   │   ├── StellarParticles.jsx   # Ambient cosmic dust with pointer parallax
│   │   │   └── HeroCanvas.jsx         # R3F Canvas, camera rig & lighting
│   │   └── ui/
│   │       ├── Navbar.jsx             # Minimalist orbital navigation & telemetry header
│   │       ├── HeroOverlay.jsx        # Editorial typography & "EXPLORE MY WORLD" CTA
│   │       └── OrbitalTelemetry.jsx   # Interactive celestial HUD modal
│   ├── data/
│   │   └── portfolioData.js           # Authentic profile, projects, and skills data
│   ├── App.jsx                        # Scene orchestration & state management
│   ├── index.css                      # Tailwind & editorial custom classes
│   └── main.jsx                       # React entry point
├── index.html                         # Google Fonts preloads & meta headers
├── tailwind.config.js                 # Bespoke theme configuration
├── vite.config.js                     # Vite build configuration
└── package.json
```

## Running the Application
```bash
npm install
npm run dev
```
Open your browser at `http://localhost:3000`.
