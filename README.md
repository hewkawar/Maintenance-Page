# Maintenance Page

A simple static page to show visitors while a site is down for maintenance.

The page reads the current hostname, so one build works on any domain: it shows "**example.com** is temporarily down while we make some improvements." Any other path redirects to `/`, so deep links land on the same page.

Built with React 19, TypeScript, Vite and Tailwind CSS 4.

## Getting started

Requires Node.js 18 or later.

```sh
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload          |
| `npm run build`   | Type-check and build static files to `dist/`  |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Run ESLint                                    |

## Deploying

Run `npm run build` and serve the `dist/` folder from any static host. To show the page during maintenance, point your domain (or a maintenance route on your proxy or CDN) at that host.

## Customizing

Everything lives in `src/App.tsx`:

- **Message and heading:** edit the text in `<main>`.
- **Footer credits:** edit the `<footer>` block.
- **Image:** replace `src/assets/traffic-cone.png`.

The colours and layout use Tailwind utility classes, and the base styles are in `src/index.css`.
