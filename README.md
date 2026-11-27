# STRUCTONOVA — Construction & Building Technology Website

A responsive React.js web application for **STRUCTONOVA® Construction Technology Group**, built with a modular component-based architecture, React Router DOM multi-page navigation, and a single centralized stylesheet (`src/styles/master.css`).

## Tech Stack
- **React 19** (Functional Components & Hooks)
- **React Router DOM v7**
- **Vite**
- **Lucide React**
- **Centralized CSS** (`src/styles/master.css`)

## Project Structure
```text
src/
├── assets/images/        # Construction & building-technology visual assets
├── components/           # Reusable UI & section components
├── data/                 # Structured data arrays (siteData.js)
├── pages/                # Route-level pages (Home, Products, Applications, Industries, About, Sustainability, Research, News, Contact, Legal)
├── styles/master.css     # Single centralized master stylesheet
├── App.jsx               # Router configuration
└── main.jsx              # Entry point
```

## Getting Started
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

