# Autonity - AI Workflow Automation Platform

Autonity is a high-fidelity, modern user interface designed for a next-generation SaaS platform. This project demonstrates advanced frontend engineering techniques, featuring complex CSS animations, glassmorphism, bento-grid layouts, and a cohesive dark-mode design system.

It is built as a single-page application (SPA) using **React**, **TypeScript**, and **Tailwind CSS**.

## ✨ Key Features

### 🎨 immersive UI/UX
*   **Dynamic Hero Section:** Features a custom CSS "planet curve" atmospheric glow, animated starfield background, and fade-in entry animations.
*   **Glassmorphism:** Extensive use of `backdrop-blur`, semi-transparent borders, and noise textures to create depth and hierarchy.
*   **Micro-Interactions:** Hover states, glowing borders, smooth transitions, and interactive elements across all cards and buttons.

### 🧩 Comprehensive Pages
*   **Landing Page:** A complete marketing front featuring a Logo Ticker, Feature Showcases, Testimonials (marquee), and Call to Action.
*   **Bento Grids:** Modern, responsive grid layouts used to display system capabilities and features in a visually engaging way.
*   **Interactive Documentation:** A fully functional documentation layout with a fixed sidebar, scroll-spy navigation, tabbed code snippets (Node/Python/Curl), and copy-to-clipboard functionality.
*   **Integrations Library:** A searchable, filterable library of integrations with detailed views for each tool (Slack, GitHub, etc.), including triggers and actions.
*   **Pricing:** A toggleable (Monthly/Yearly) pricing section with comparison tables and an accordion-style FAQ.
*   **Authentication:** Beautifully designed Login and Signup pages featuring social auth simulation and form validation styles.
*   **Utility Pages:** Custom 404 "Lost in Space" page, Changelog timeline, Contact forms, and About Us sections.

## 🛠️ Tech Stack

*   **Framework:** React 19
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (configured for rapid prototyping via CDN in this build, but compatible with PostCSS).
*   **Icons:** Lucide React (feather-light, consistent icon set).
*   **Animation:** Native CSS Keyframes (Tailwind `animate-` utilities) for performance.

## 📂 Project Structure

The codebase is organized for scalability and maintainability:

```text
/
├── components/          # Reusable UI components and Page views
│   ├── Hero.tsx         # Main landing hero with animations
│   ├── Navbar.tsx       # Responsive navigation
│   ├── BentoGrid.tsx    # Feature grid layout
│   ├── DocsPage.tsx     # Documentation logic and layout
│   ├── Integrations*.tsx# Integration library and details
│   ├── PricingPage.tsx  # Pricing logic and tables
│   ├── Auth*.tsx        # Login and Signup pages
│   └── ...              # Other sections (Footer, CTA, etc.)
├── App.tsx              # Main routing logic (Client-side)
├── index.tsx            # Entry point
└── index.html           # HTML template & Tailwind Config
```

## 🎨 Design System

The project uses a custom Tailwind configuration injected via the HTML head:

*   **Colors:**
    *   **Background:** `#000000` (Pure Black) & `#0C0C0C` (Off-black for cards)
    *   **Brand:** `#2e9e48` (Emerald Green) used for primary actions and glows.
    *   **Text:** Zinc scale (`text-zinc-400`, `text-zinc-500`) for hierarchy.
*   **Typography:** `Inter` font family for a clean, industrial aesthetic.
*   **Effects:**
    *   **Noise:** A subtle SVG noise overlay applied globally for texture.
    *   **Glows:** Radial gradients used heavily to create lighting effects behind objects.

## 🚀 Getting Started

1.  **Installation:**
    Ensure you have Node.js installed, then run:
    ```bash
    npm install
    ```

2.  **Development:**
    Start the local development server:
    ```bash
    npm start
    ```

3.  **Build:**
    Create a production-ready build:
    ```bash
    npm run build
    ```

---

*Designed and engineered with precision.*
