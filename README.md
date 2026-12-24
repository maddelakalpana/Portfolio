# Portfolio

Personal multi-page portfolio website of **Maddela Kalpana**, built with modern semantic HTML5, WCAG accessibility guidelines, ARIA labels and roles, and SEO-friendly metadata.

## Pages

- `index.html` — Home overview, career goal, key skills, and project highlights
- `about.html` — Education (B.Tech CSE, Intermediate, 10th), strengths, achievements/activities, and languages known
- `skills.html` — Technical skills (Python, HTML, CSS, JavaScript, VS Code, GitHub) and professional skills
- `projects.html` — Personal Portfolio Website and Learning Agent
- `contact.html` — Accessible, tab-navigable contact form and direct contact details

## Additional Files

- `css/style.css` — Responsive, accessible stylesheet with high-contrast colors, keyboard focus styles, and skip-link support
- `js/contact.js` — Progressive-enhancement client-side validation with ARIA live status updates and inline error alerts
- `js/theme.js` — Light/dark theme toggle with saved user preference
- `favicon.svg` — Lightweight monogram favicon

## Accessibility & SEO Highlights

- Strict semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<address>`, `<time>`)
- Skip navigation link, sequential heading hierarchy (`h1` → `h2` → `h3`), and unique navigation labels
- ARIA attributes (`aria-label`, `aria-labelledby`, `aria-describedby`, `aria-current="page"`, `aria-invalid`, `role="alert"`, `role="status"`, `aria-live="polite"`)
- Unique page titles and meta descriptions, Open Graph / Twitter Card metadata, and Schema.org `Person` JSON-LD structured data

## Run Locally

No build tools or dependencies are required. Clone the repository and start a local server from its folder:

```sh
git clone https://github.com/maddelakalpana/Portfolio.git
cd Portfolio
```

On Windows, run:

```powershell
py -m http.server 8000
```

On macOS or Linux, run:

```sh
python -m http.server 8000
```

Then open http://127.0.0.1:8000 in a browser. Alternatively, open `index.html` directly.

## Publish on GitHub Pages

To make the website available to everyone, open the repository's **Settings → Pages**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, then save. GitHub Pages will publish the site at:

https://maddelakalpana.github.io/Portfolio/

Once published, visitors can open that link directly; they do not need to run any commands.

## Contact

- Email: `maddelakalpana1@gmail.com`
- LinkedIn: https://www.linkedin.com/in/kalpana-maddela-5b6601385
