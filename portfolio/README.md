# Kartik Thakur Portfolio Website

A single-page, responsive portfolio built with vanilla HTML, CSS, JavaScript, and a small Node + Express backend for contact messages.

## How to run it
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Express server:
   ```bash
   npm start
   ```
3. Visit `http://localhost:3000`.

You can still open `index.html` directly for layout-only viewing, but the contact form needs the Express server.

## Structure
- `index.html` - all page content/sections
- `style.css` - design system, layout, and animations
- `script.js` - interactivity, project link handling, and contact form submission
- `server.js` - Express static server and `/api/contact` endpoint
- `assets/projects/` - project preview images
- `messages/contact-messages.jsonl` - local contact submissions created after the first form submit

## Customizing
- Update text directly inside `index.html`.
- Replace the SVG previews in `assets/projects/` with real screenshots or GIFs using the same filenames, or update the image `src` values in each `.project__visual`.
- Replace each disabled `Live demo` and `GitHub` project link in `index.html` with the real deployed app and repository URLs, then remove `project-link--disabled` and `aria-disabled="true"`.
- Colors and fonts are defined as CSS variables at the top of `style.css` under `:root`.

## Contact backend
The contact form posts to `POST /api/contact`. Messages are stored locally as newline-delimited JSON in `messages/contact-messages.jsonl`.

For production, connect this endpoint to an email service, database, or CRM instead of local file storage.
