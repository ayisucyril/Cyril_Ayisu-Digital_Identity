# Cyril Ayisu · Portfolio

A responsive React, TypeScript and Vite portfolio with a white and blue design system. The site includes project and article pages, an education and experience timeline, a contact draft flow and a Vercel build configuration.

## Run locally

Install Node.js 20.19+ or 22.12+ and run:

~~~sh
npm ci
npm run dev
~~~

Run `npm run check` for TypeScript validation, `npm test` for route and content smoke tests and `npm run build` for the production build. Use `npm run preview` to preview the build.

## Edit content

Update `src/data/content.json` for the profile, experience, skills, projects, articles and achievements. Empty strings represent unprovided links and contact information. Add verified project technologies to the `technologies` arrays. Project images can be placed in `public/images/` and referenced with a root-relative path. The illustrations are conceptual placeholders.

The supplied portrait is at `public/images/profile.jpg`. Replace it with another portrait using the same filename. Set `profile.cv` to a real file path such as `/files/cyril-ayisu-cv.pdf` after adding the file under `public/`. The download button is disabled until then.

Add a verified email address to `profile.email` to enable the email-app fallback. The form opens a prefilled email draft and the visitor sends it in their email app. Without an address, the form creates a copyable draft and explicitly indicates that nothing was sent. Add complete verified social URLs to the corresponding profile fields to activate them.

Add articles with a unique URL-safe `slug`, title, category, summary and paragraphs. Add achievements as objects with `title`, `issuer`, `date` and an optional `image` path.

## Deployment

Import the repository into Vercel with the Vite preset. The build command is `npm run build` and the output directory is `dist`. No deployment has been performed.

Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` to the final site origin when known. Set the same environment variable in Vercel before building. The build generates canonical and social URLs plus a sitemap when the origin is configured. Without it, robots.txt is still generated and no placeholder domain is published.

The build also writes route-specific HTML metadata for project and article pages. Vercel serves existing static files before applying rewrites. Local Vite preview uses client-side routing.
