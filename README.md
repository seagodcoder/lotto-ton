# LottoTon

LottoTon is a mobile-first lottery interface built with React, TypeScript, Tailwind CSS, and Vite. The current repository is a front-end prototype: screens use local sample data and assets, and no wallet, blockchain, payment, authentication, or backend API integration is implemented yet.

## Features

- Responsive application shell optimized for viewports up to 430px
- Home dashboard with balance, jackpot slider, team, FAQ, and tutorial sections
- Four swipeable jackpot variants with direct pagination controls
- Interactive number selection and automatic number picking
- Balance, ticket history, news, profile, jackpot, and win screens
- Shared gradient backgrounds, buttons, typography, and result components
- Fixed mobile navigation and client-side routing

## Tech stack

- React 19
- TypeScript 6
- React Router 7
- Tailwind CSS 4
- Vite 8
- Oxlint

## Requirements

- A current Node.js LTS release
- npm

## Getting started

```bash
npm install
npm run dev
```

Vite prints the local development URL after startup. Open that URL in a browser and use a mobile-sized viewport for the intended layout.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Check the codebase with Oxlint |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Routes

| Path | Screen |
| --- | --- |
| `/` | Home dashboard |
| `/balance` | Balance and deposit history |
| `/tickets` | Lottery tickets |
| `/news` | News and newsletter form |
| `/profile` | User profile |
| `/bet` | Number selection and bet builder |
| `/jackpot` | Jackpot result |
| `/win` | Standard win result |
| `/routers` | Internal route directory |

## Project structure

```text
src/
├── assets/                 Images, icons, and navigation artwork
├── components/
│   ├── background/         Shared gradient surfaces
│   ├── button/             Button and button-link variants
│   ├── home/               Home page sections and jackpot cards
│   ├── layout/             Header, bottom navigation, and app shell
│   ├── result/             Jackpot and win result presentation
│   └── typography/         Shared page and section headings
├── lib/                    Small shared utilities
├── pages/                  Route-level screen components
├── App.tsx                 Router and route definitions
├── index.css               Tailwind theme and global utilities
└── main.tsx                React entry point
```

Public static assets live in `public/`. Build and lint configuration is kept in the repository root.

<!-- hash:39264b985e3d6ba6c596910634d58f5c6ce06e5c -->

## Development notes

- Use the `@/` alias for imports from `src/`.
- The interface content is currently in Russian.
- UI data such as tickets, transactions, news, profile details, timers, and balances is static sample data.
- Form actions and payment-related buttons are presentation-only unless their component explicitly contains local interaction logic.
- The app uses `BrowserRouter`; production hosting must redirect unknown routes to `index.html`.

## Production check

Before handing off changes, run:

```bash
npm run lint
npm run build
```
