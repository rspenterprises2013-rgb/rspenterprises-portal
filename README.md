# RSP Enterprises website (React + Vite)

Single-page website for **rspenterprises.net**, built with React and Vite and hosted on Cloudflare Pages.

## Project layout

```
index.html              page title, SEO and social-share tags
src/main.jsx            app entry
src/App.jsx             puts the sections in order
src/components/         one file per section (Header, Hero, Services, Projects, Contact …)
src/hooks/useReveal.js  fade-in on scroll
src/styles/site.css     main design
src/styles/motion.css   animations
public/img/             all photos and logos (served as /img/…)
public/_headers         Cloudflare caching and security headers
```

**To edit text:** open the section file in `src/components/` and change the words between the tags.
**To change a photo:** replace the file in `public/img/` and keep the same name.
**To change the WhatsApp number used by the form:** edit `WHATSAPP` at the top of `src/components/Contact.jsx`.

## Run on your computer (optional)

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # makes the production site in /dist
```

---

## Deploy to Cloudflare Pages

### 1. Put the code on GitHub
1. Unzip this folder.
2. In your repo `rspenterprises2013-rgb/rspenterprises-portal`, upload **all files and folders** so that
   `package.json` sits at the top level of the repo. Do not upload `node_modules` or `dist`.
   (Easiest: on GitHub, choose **Add file → Upload files** and drag in the contents of the unzipped folder.)
3. You can delete the old `.mhtml` file. It is no longer needed.

### 2. Create the Pages project
1. Go to **dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git**.
2. Pick the repo **rspenterprises-portal**, then **Begin setup**.
3. Use these build settings:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | **Vite** (or **React (Vite)**) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(leave empty)* |
| Environment variable (optional) | `NODE_VERSION` = `22` |

4. Click **Save and Deploy**. After about a minute the site is live at `https://rspenterprises-portal.pages.dev`.

From now on, every commit to `main` rebuilds and publishes the site automatically.

### 3. Connect rspenterprises.net (domain at GoDaddy)
1. **Add the domain to Cloudflare.** In the dashboard, click **Add a domain**, enter `rspenterprises.net`, and choose the **Free** plan.
   Keep any existing **MX / TXT** records, or company email will stop working.
2. Copy the **two nameservers** Cloudflare shows, for example `xxx.ns.cloudflare.com`.
3. **In GoDaddy:** go to **My Products → Domains → rspenterprises.net → DNS → Nameservers → Change**,
   choose **"I'll use my own nameservers"**, paste both Cloudflare nameservers, and save.
   If **DNSSEC** is on in GoDaddy, turn it off first.
4. Wait for Cloudflare to email you that the domain is **Active**. This usually takes minutes, and at most 24–48 hours.
5. **Link the domain to the site.** Go to **Workers & Pages → rspenterprises-portal → Custom domains → Set up a custom domain**,
   add `rspenterprises.net`, then repeat for `www.rspenterprises.net`. Cloudflare creates the DNS records and HTTPS certificate for you.
6. (Optional) To send `www` to the main address, go to **Rules → Redirect Rules** and create a rule that redirects
   `www.rspenterprises.net/*` to `https://rspenterprises.net/${1}` (301).

## Enquiry form

The site has no server, so **Send enquiry** opens WhatsApp (+91 99010 39765) with the customer's details already typed in.
The customer only has to press send. To receive enquiries by email instead, you can later connect a form service
such as Formspree or Web3Forms in `src/components/Contact.jsx`.
