# SHund Trade SIA — Corporate Website

## What this is

A static brochure website for SHund Trade SIA, a Latvian-registered commodity trading house specialising in crude oil and refined petroleum products. The site establishes the company's legal identity, describes its trading activities, and provides a contact form for prospective counterparties. It is built with HTML, Tailwind CSS, and vanilla JavaScript — no frameworks, no server-side code, no databases.

## Pre-launch checklist

Before going live, complete the following:

- [ ] **Formspree form ID.** Create a form at [formspree.io](https://formspree.io), copy the form endpoint URL, and replace `YOUR_FORM_ID` in `config.js`.
- [ ] **Recipient email.** Update `RECIPIENT_DISPLAY` in `config.js` with the actual contact email address to show on the site.
- [ ] **Official excerpt PDF.** Replace `assets/excerpt.pdf` with the real official excerpt from the Latvian Commercial Register. Keep the filename `excerpt.pdf`.
- [ ] **Domain and DNS.** Point your domain to the Cloudflare Pages deployment.
- [ ] **Legal review of Privacy Notice.** Have legal counsel review the Privacy Notice text in the `#privacy` section before launch.
- [ ] **Test the contact form.** After setting up Formspree, submit a test inquiry to confirm delivery.

## How to change the contact form recipient

1. Log in to your [Formspree dashboard](https://formspree.io).
2. Open your form and change the destination email address.

Alternatively, create a new form in Formspree and replace the `FORM_ENDPOINT` value in `config.js` with the new form's URL (e.g., `https://formspree.io/f/xyzabc12`).

## How to change the displayed contact email

Open `config.js` in a text editor. Change the `RECIPIENT_DISPLAY` value to the new email address. Save, commit, and redeploy.

## How to update text content

All visible text lives in `/i18n/en.js`. Open that file, find the key for the text you want to change, edit the value, save, commit, and redeploy. The keys are descriptive (e.g., `hero.h1.line1`, `about.heading`, `contact.subheading`).

## How to replace the official excerpt PDF

Replace the file at `assets/excerpt.pdf` with the new PDF. Keep the filename exactly as `excerpt.pdf`. Commit and redeploy.

## How to deploy

This site is designed for **Cloudflare Pages**:

1. Push the repository to GitHub or GitLab.
2. In the Cloudflare dashboard, go to **Pages** and create a new project.
3. Connect your Git repository.
4. Set the build command to `npm run build`.
5. Set the output directory to `/` (the root of the repository).
6. Deploy. Every push to the `main` branch will automatically redeploy.

## Local development

1. Install dependencies: `npm install`
2. Start the Tailwind CSS watcher: `npm run dev`
3. Open `index.html` in your browser. For a proper local server, run `npx serve .` in a separate terminal and open the URL it provides.

Changes to `src/input.css`, `tailwind.config.js`, or any HTML/JS file will be picked up by the Tailwind watcher and recompiled into `styles.css`.

## Adding a second language later

The site is built with internationalisation in mind. All translatable text is stored in `/i18n/en.js` and injected into the page via `data-i18n` attributes. To add Russian (or any other language):

1. Copy `/i18n/en.js` to `/i18n/ru.js`.
2. Translate all the values in the new file (keep the keys the same).
3. Add a language switcher to the header (e.g., two buttons "EN" / "RU") that loads the corresponding language file and re-runs the translation function.
4. The `js/i18n.js` script handles applying translations — it reads `window.I18N` and updates all elements with `data-i18n` attributes.
