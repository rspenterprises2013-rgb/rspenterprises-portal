# RSP Enterprises – website

Website for RSP Enterprises (excavation, shoring, rock breaking, demolition and building & land development, Bangalore – Hosur, since 2000).

Built with **React 19** and **Vite** as **one scrolling page**: an opening logo reveal, a full-screen photo slideshow hero, scroll-driven motion and 3D tilt cards (Motion) and smooth scrolling (Lenis). Checked with ESLint and Prettier and tested with Vitest and Testing Library. Every push to `main` runs lint, format check and tests, builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`; nothing is published if a check fails.

Live: https://vignesh131297.github.io/rsp-enterprises-website/

Earlier versions are kept as git tags: `static-v1` (plain HTML) and `multipage-v2` (the 5-page React site).

## Run it locally

```bash
npm install
npm run dev           # local dev server with hot reload
npm test              # run the tests
npm run lint          # ESLint
npm run format        # format all files with Prettier
npm run build         # production build into dist/
```

## Page sections (top to bottom)

Hero (full-screen site photo slideshow) → On-site photo reel → About & numbers → Services → How we work (sideways scroll) → Fleet → Why RSP & business focus → Projects → Clients → Team & safety → Contact form → Footer.

## Project layout

| Path                    | What it is                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `src/App.jsx`           | Puts the sections in order and turns on smooth scrolling                                       |
| `src/sections/`         | One file per page section                                                                      |
| `src/components/`       | Header, enquiry form, machine line drawings and motion helpers (`Motion.jsx`)                  |
| `src/data/`             | All the words and numbers: `company.js`, `projects.js`, `fleet.js`, `clients.js`, `contact.js` |
| `src/styles/global.css` | All styles (colours from the logo: black and gold)                                             |
| `public/img/photos/`    | Real site photos, each in 960 / 1600 / 2400 px, WebP and JPEG                                  |
| `public/img/`           | Also `brand/`, `clients/`, `projects/`, `site/`                                                |

## Common updates

- **Text from the company profile** (services, strengths, focus, team, safety): `src/data/company.js`.
- **Fleet availability:** edit `AVAILABLE_THIS_WEEK` and `UPDATED_ON` in `src/data/fleet.js`. Use `null` to show "Ask for this week".
- **Projects:** edit `PROJECTS` in `src/data/projects.js`. Leave `img` empty if there's no photo; the project is then listed without one.
- **Photos:** only use photos where everyone on site wears a helmet and hi-vis, and crop off any GPS / date stamps.
- **Client logos:** add the logo to `public/img/clients/` and a line to `src/data/clients.js`.
- **Phone numbers and emails:** `src/data/contact.js`.

## Hosting on Cloudflare Pages

Build for the root of a domain with `BASE_PATH=/ npm run build`, then upload the `dist/` folder in Cloudflare Pages (Create project → Direct Upload). `public/_headers` sets long caching for the built files and images.

## Hosting somewhere else

The site is built for the GitHub Pages sub-path `/rsp-enterprises-website/`. To host it at the root of a domain (for example www.rspenterprises.net), build with `BASE_PATH=/ npm run build` and upload the `dist/` folder. The host should serve `index.html` for unknown paths (single-page app); `dist/404.html` already does this on GitHub Pages.

## Enquiries: email and WhatsApp

The quote form emails each enquiry to pm@rspenterprises.net automatically (through EmailJS, no server needed) and gives the visitor a one-tap WhatsApp button with the same text. Setup steps and the template are in [`email-templates/README.md`](email-templates/README.md). Until the three `EMAILJS_*` repository variables are set, the form offers WhatsApp only.

## Contact used on the site

R. Saravanaperumal · +91 99010 39765 · +91 95245 80969 · pm@rspenterprises.net · rspenterprises2013@gmail.com
No. 17, Diya Bhavan, 4th Main, Annapoorneshwari Layout, Near Mother Theresa School, Varanasi, Bangalore – 560036 · GSTIN 29BWOPS8261A2Z1
