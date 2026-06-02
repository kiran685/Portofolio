# M.S.S Kiran — Portfolio

A modern responsive portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Local development

Install dependencies and run the dev server:

```bash
cd /d d:\portifolio
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Contact form

The site includes a contact form that POSTs to `/api/contact`.

Recommended: deploy to Vercel and set `SENDGRID_API_KEY` as an environment variable to enable email delivery via SendGrid.

### Vercel setup (SendGrid)

1. Sign up for SendGrid and create an API Key with `Mail Send` permission.
2. In your Vercel project settings, add an Environment Variable `SENDGRID_API_KEY` with the API key value.
3. Optionally set `TO_EMAIL` to change the recipient address (defaults to `sskiran961@gmail.com`).
4. Deploy — the serverless function in `/api/contact.js` will send messages via SendGrid.

### Formspree fallback

If you prefer not to use SendGrid, you can connect the form to Formspree:

- Create a Formspree form and get the endpoint (e.g. `https://formspree.io/f/{your-id}`)
- In `src/components/Contact.jsx` replace the fetch URL `/api/contact` with the Formspree endpoint and set method to `POST` with `Content-Type: application/json`.

## Deployment (Vercel)

1. Push your project to GitHub.
2. Import the repository in Vercel.
3. Add the `SENDGRID_API_KEY` environment variable (if using SendGrid).
4. Deploy.

## Notes

- The serverless function uses SendGrid; keep your API key secret.
- You can adjust email `from` in `api/contact.js` to match your domain.

---

© 2026 M.S.S Kiran
