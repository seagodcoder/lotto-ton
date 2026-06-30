# LottoTon

Decentralized lottery front-end built with React, TypeScript, and Tailwind CSS on the TON blockchain.

## Tech Stack

- **React 19** — UI library
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Utility-first styling
- **Vite** — Build tool and dev server
- **React Router** — Client-side routing

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/       # Header, Footer, Layout wrapper
│   └── ui/           # Reusable UI components (Button, etc.)
├── lib/              # Utility functions
├── pages/            # Route-level page components
├── App.tsx           # Root component with routing
├── main.tsx          # Application entry point
└── index.css         # Global styles & Tailwind theme
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start dev server         |
| `npm run build` | Type-check and build     |
| `npm run lint`  | Run oxlint               |
| `npm run preview` | Preview production build |
