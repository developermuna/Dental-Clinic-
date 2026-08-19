# WE DESIGN SMILES | Advanced Cosmetic & Restorative Dental Studio

An immersive, premium dental clinic website built using **React 18**, **Vite**, **TypeScript**, and **Tailwind CSS**. The website features high-end scroll-driven background animations, interactive elements, custom mobile haptic feedback, and a HIPAA-compliant booking system.

---

## 🏗️ Architecture & Core Mechanics

The website uses a modern single-page-app (SPA) architecture designed for maximum performance, buttery-smooth scrolling, and responsive layouts. 

### 1. Scroll-Driven Frame Scrubbing (Canvas Animation)
Instead of loading massive background videos that lag and buffer, the website utilizes **pre-rendered image sequences** drawn to high-performance HTML5 `<canvas>` elements.
* **Preloading Cache**: In components like [HeroVideoSection](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/HeroVideoSection.tsx) and [BookingFormSection](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/BookingFormSection.tsx), a progressive loading routine caches WebP frame sequences into memory.
* **Lerp & Animation Loop**: An interpolation routine (`linear interpolation` or `lerp`) transitions between current scroll positions and target frames inside a `requestAnimationFrame` loop, delivering 60fps frame transitions matching the user's scroll speed.
* **Dynamic Sizing**: Canvas dimensions are synced to high-density device pixel ratios (DPR) to stay ultra-sharp on retina screens.

### 2. Smooth Scrolling Ecosystem
To achieve uniform kinetic scroll speeds across all browsers (including Safari, Chrome, and Firefox), the website wraps the app in a custom smooth scroll provider.
* **Lenis**: Provides lightweight, smooth inertial momentum scrolling.
* **GSAP integration**: Synchronizes Lenis scroll events with `ScrollTrigger.update()` so scroll-driven events occur in perfect lockstep with the frame sequences.

### 3. State-Driven Booking Form
The booking portal features input validation and is designed to submit securely to modern APIs or transactional email services.
* **React Hook Form**: Minimizes re-renders and handles client-side form validation.
* **Dynamic Bounds**: Automatically limits selectable dates to between "Today" and "60 Days out".
* **EmailJS & POST integration**: Built-in support to forward entries to backend servers or EmailJS APIs.

### 4. Interactive UX Enhancements
* **Mobile Haptics**: Uses the HTML5 Vibration API to trigger subtle physical clicks on supported mobile devices when buttons, cards, or links are tapped.
* **Scroll-Spy Active Navigation**: The header updates active link highlights dynamically by observing section layout bounds.

---

## 📁 Folder Structure

Here is the structured layout of the project:

```text
WE DESIGN SMILES/
├── public/                     # Static assets served directly
│   └── videos/
│       ├── video_1_frames/     # Immersive reception walkthrough (240 WebP frames)
│       ├── video_2_frames/     # Smile makeover transitions (175 WebP frames)
│       └── video_3_frames/     # Dental clinic architecture overview (160 WebP frames)
├── src/                        # Main application source code
│   ├── components/             # Reusable UI component modules
│   │   ├── AboutSection.tsx    # Doctors bios, stats grid, and credentials
│   │   ├── BookingForm.tsx     # Validated scheduler form with validation rules
│   │   ├── BookingFormSection.tsx # Section containing BookingForm with video background 3
│   │   ├── Footer.tsx          # Clinic details, contact info, hours, and legal pages
│   │   ├── HeroVideoSection.tsx # Phase 1 (walkthrough) + Phase 2 (smile) frame scrubber
│   │   ├── index.ts            # Component exports index
│   │   ├── LocationSection.tsx # Google maps Vadodara location details
│   │   ├── Navbar.tsx          # Fixed glassmorphic navigation header
│   │   ├── ServicesSection.tsx # Dental treatments grid (Cleaning, Veneers, Invisalign)
│   │   ├── SmoothScrollProvider.tsx # Lenis + GSAP synchronization hook
│   │   └── VideoScrubber.tsx   # Custom canvas scrubber base component
│   ├── utils/
│   │   └── haptics.ts          # Haptic vibration API wrapper utility
│   ├── App.tsx                 # Core page layout assembler
│   ├── index.css               # Tailwind directives & global custom styles
│   └── main.tsx                # React app mount entrypoint
├── index.html                  # Global HTML Shell & SEO Meta tags
├── package.json                # Project dependencies and npm scripts
├── postcss.config.js           # PostCSS configuration for Tailwind compiler
├── tailwind.config.js          # Tailwind CSS style definitions
├── tsconfig.json               # TypeScript compiler config
└── vite.config.ts              # Vite server & bundler configuration
```

---

## 🛠️ Core Libraries & Dependencies

| Dependency | Purpose |
| :--- | :--- |
| **`react` (v18.3)** | Core framework for stateful component declarations. |
| **`gsap` (v3.15)** | GreenSock Animation Platform used for smooth timeline updates. |
| **`lenis` (v1.3)** | Smooth inertia scroll controller. |
| **`react-hook-form` (v7.85)** | Lightweight form validation and processing layer. |
| **`tailwindcss` (v3.4)** | Styling framework used for utility-first styling and glassmorphism. |
| **`typescript` (v5.5)** | Type checking and compile-time code safety. |
| **`vite` (v5.3)** | Ultra-fast development server and production bundler. |

---

## 🧱 Key Components & Modules

### 1. [Navbar.tsx](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/Navbar.tsx)
* Fixed overlay header that transitions from solid black gradient (default) to transparent white with a blur filter once scrolled.
* Tracks viewport positions of `#hero`, `#services`, `#about`, `#location`, and `#book` to automatically update menu active highlights.
* Connects mobile hamburger menu trigger with staggered fade-in animations.

### 2. [HeroVideoSection.tsx](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/HeroVideoSection.tsx)
* Hosts the primary showcase combining **Walkthrough** and **Smile Transformations** into a single scrollable canvas.
* Fades out navigation overlays and adjusts heading labels dynamically when the scroll index shifts past the boundary.

### 3. [ServicesSection.tsx](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/ServicesSection.tsx)
* Renders individual service cards with custom SVG vectors, specialized offerings list, transition states, and instant booking hooks.

### 4. [LocationSection.tsx](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/LocationSection.tsx)
* Embedded responsive Google Maps iframe set to Vadodara, Gujarat clinic address coordinates.
* Displays operating hours, contact phone numbers, and physical navigation details.

### 5. [BookingForm.tsx](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/components/BookingForm.tsx)
* Restricts dates dynamically to block historical appointments.
* Validates correct inputs (e.g. 10-digit phone number, correct email format, selected times inside operational hours).
* Handles loading overlays and presents a HIPAA compliance confirmation message.

### 6. [haptics.ts](file:///c:/Users/marco/Desktop/Image%20Assets/Dental%20Clinic/WE%20DESIGN%20SMILES/src/utils/haptics.ts)
* Checks for system support (`navigator.vibrate`) before triggering physical patterns to prevent warnings on unsupported desktop screens.

---

## 🚀 Running the Project

### Installation
```bash
npm install
```

### Run Locally (Development Server)
```bash
npm run dev
```
*The local development server will start on [http://localhost:3000](http://localhost:3000).*

### Production Build
```bash
npm run build
```
*Compiles TypeScript and creates optimized bundles inside `/dist` folder.*
