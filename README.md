# SecureBudget Frontend

React app for budget tracking with security features.

## Quick Start

bash
cd frontend
npm install
npm run dev


Runs on http://localhost:5173

## Features

- ✅ User registration & login
- ✅ Add income/expense transactions  
- ✅ View transaction history
- ✅ Security testing panel
- ✅ Responsive design

## Connect to Backend

Make sure your backend is running on http://localhost:5000

The frontend automatically connects to:
- http://localhost:5000/api (development)
- Your deployed backend URL (production)

## Security Testing

Use the Security Testing tab to:
- Test SQL injection attacks
- Try XSS payloads
- Check input validation
- Verify authentication

## Build & Deploy

bash
npm run build


Deploy the dist folder to Vercel, Netlify, or any static host.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Axios for API calls

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
