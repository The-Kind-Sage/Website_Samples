# Cosmos Portfolio — Solar System Themed Web Application

A highly modern, visually stunning, and fully responsive portfolio web application inspired by the Solar System and space universe.

## ✨ Features Implemented

### 🎨 Visual Design
- **Glassmorphism UI** with frosted glass navbar, cards, and panels
- **Dark/Light mode** with smooth animated transitions
- **6 Dynamic theme palettes**: Cosmic, Neon, Golden, Pink, Emerald, Silver
- **4 Global font families**: Inter, Space Grotesk, Orbitron, JetBrains Mono
- **Cinematic space background** with Three.js particle fields

### 🌌 Solar System Experience
- **Interactive 3D Solar System** powered by Three.js
- **7 Planets** orbiting the sun with unique colors and speeds
- **Camera transitions** that follow navigation between sections
- **Parallax star field** with 10,000+ dynamically rendered stars

### 🎯 Sections (7 Total)
1. **HOME (Sun)** — Hero section with animated metrics
2. **ABOUT (Mercury)** — Personal introduction with skill highlights
3. **SKILLS (Mars)** — Interactive skill categories with hover effects
4. **PROJECTS (Jupiter)** — Project showcase with 3D hover tilt
5. **EXPERIENCE (Saturn)** — Timeline with orbital rings visualization
6. **CONTACT (Neptune)** — Contact form with social links
7. All sections mapped to Solar System planets

### 🎬 Animations & Interactions
- **Custom cursor** with magnetic hover effects and trailing glow
- **Smooth page transitions** using Framer Motion
- **Planet-switching animations** when navigating
- **Magnetic buttons** that respond to cursor movement
- **3D perspective cards** with tilt and depth
- **Floating orbital tech badges**

### 🖱️ Custom Cursor System
- Semi-transparent circular cursor (default cursor hidden)
- Scaling and glow on interactive elements
- Magnetic attraction to buttons
- Smooth spring animations
- Blend-mode difference for visibility

### 📱 Responsive Design
- Mobile hamburger menu with animated transitions
- Adaptive grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🛠️ Tech Stack

- **React 18** + TypeScript
- **Tailwind CSS** + Custom CSS with glassmorphism
- **Framer Motion** for animations
- **Three.js** for 3D solar system rendering
- **GSAP-ready** for future enhancements
- **Lucide React** for icons

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## 🎨 Theme System

The application includes a complete theme engine:
- Instant color palette switching across all UI elements
- Dark/Light mode toggle with cosmic vs clean aesthetics
- Global font switching with smooth transitions
- All changes persist through section navigation

## 🌟 Performance

- Lazy-loaded Three.js scene
- Optimized particle systems
- Hardware-accelerated animations
- Code-split components
- < 1MB gzipped bundle size
