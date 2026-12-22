# CLAUDE.md

Alessio's public personal website. Plain HTML/CSS/JS, no build step, no tests. Content in English.
GitHub Pages publishes `main` automatically after a merge.

## Rules
- Do not add npm, a bundler, a linter or any other tool without Alessio's approval.
- Ask Alessio before changing how the site is published.
- To publish a change follow the `ship-website-change` skill.
- After editing a `.js` file run `node --check <file>.js` (a hook already does it after every edit).
- When you change `css/style.css`, `data/content.js` or a `js/*.js`, bump its `?v=N` in every HTML file that includes it.
- Preview with `python -m http.server 8000`, not `file://`. Check the console and the section you changed.
- Do not build an automatic sync of Projects from GitHub: Alessio decided against it for now.

## Where things are
- `data/content.js`: all the content, in the global `SITE`. Never hardcode content in HTML or renderers.
- `js/main.js`: shared renderer, theme, mobile nav, scroll-spy. One render function per `SITE` key, guarded by `getElementById`.
- `js/course.js`: `course.html?id=<slug>` from `SITE.courses[slug]`:
  `{ title, subtitle?, professor, professorHref?, meta?, links: [{label, href}], sections: [{heading, body}] }`.
- `js/extra-things.js`: `extra-things.html` from `SITE.extraThings`.
- `css/style.css`: all styles. Dark theme = `data-theme="dark"` on `<html>`, set by an inline script in each `<head>` to avoid a flash.

## Content
- Links use `.text-link`.
- Write people's names in full ("Jasper van Wezel", not "J. van Wezel").
- Link a person to, in order: Google Scholar or InspireHEP, personal academic page, detailed official profile, university directory.
- Never guess a URL. If nothing can be verified, leave the item as it is and say so.
- Course pages show month, year and university, never lecture times or rooms.
- Keep the "elsewhere" section (his brother's startup) discreet, near Contact.
- New seminars and workshops go in "Seminars, Workshops & Extra Courses" in `education`. A group has `items` or `subgroups: [{heading, items}]`.
- The `media` arrays in `extraThings` are empty on purpose: Alessio will send the files.

## Project screenshots
- Files go in `images/projects/<slug>/` (slug = last part of the `repo` URL), listed in the project's `screenshots`.
- Site with a live `href`: run the `capture-screenshots.yml` workflow, pull its commit, then update `screenshots`.
- App without a public URL: ask Alessio for screenshots, or run it locally with fake data. Never invent paths.
- Theses and notes: PDF pages rendered with `pdftoppm`.
- Portrait images get `.portrait-row` automatically. Do not force them into the 16:10 box: they get cut.

## CSS traps
- `.section` and `.hero` need `scroll-margin-top: var(--header-height)` (80px). Check it if the header height changes.
- In contact cards label and value must be `display: block`, or long values overflow.
