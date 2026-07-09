# Crescent Result - Mock React Implementation

Quick scaffold to replicate the results UI as a starting point.

Prerequisites:
- Node.js 18+ and npm

Install and run:

```bash
npm install
npm run dev        # starts Vite dev server
npm run start:api  # starts the mock Express API on port 3001
```

Visit `http://localhost:5173` (Vite default) while running the mock API, or use the built-in serverless API when deploying to Vercel.

Local development options:
- Option A (local mock API): keep the mock Express server running

```bash
npm run start:api   # starts mock API on port 3001
npm run dev
```

Vite is configured to proxy `/api` to `http://localhost:3001` so the frontend can call `/api/result` during development.

- Option B (use serverless API locally): you can test the serverless function by building and previewing the site after `npm run build`.

Deploying to Vercel (recommended):

1. Push this repository to GitHub (or GitLab).
2. Sign in to Vercel and create a new project, import the repository.
3. Vercel will detect a Vite app. Set the build command to `npm run build` and the output directory to `dist` if not auto-detected.
4. The serverless API is in the `api/` folder; Vercel will automatically expose it at `/api/result`.

After deployment, the site will be live and the frontend requests to `/api/result` will invoke the serverless function.

Notes:
- Replace `src/assets/logo.svg` and `src/assets/bg.jpg` with the real logo/background images to match the target site exactly.
- For pixel-perfect fonts/colors, add the target font (via Google Fonts or self-host) and tweak `src/styles.css`.

