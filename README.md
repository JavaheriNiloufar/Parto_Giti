# Parto Giti International Co. · پرتوگیتی بین‌الملل

Bilingual corporate website (Persian default, English via header switcher).

- **Stack:** React 19, Vite 7, React Router 7
- **Hosting:** GitHub Pages (`/Parto_Giti/` base path)
- **Live site:** https://javaheriniloufar.github.io/Parto_Giti/

## Local development

```bash
npm install
cp .env.example .env   # optional: Formspree form ID
npm run dev
```

Persian home: http://localhost:5173/fa  
English home: http://localhost:5173/en

## Formspree (contact, quotation, inquiry, proforma)

1. Create a form at [formspree.io](https://formspree.io).
2. Set the notification email to **javaheriniloufar23@gmail.com**.
3. Copy the form ID into `.env`:

   `VITE_FORMSPREE_FORM_ID=xxxxxxxx`

4. For production, add the same name as a **GitHub repository secret** so the Pages workflow can inject it at build time.

Without this variable, forms show a clear message and do not pretend to send mail.

## Deploy

Push to `main`. GitHub Actions runs `npm run build:pages` and publishes `dist` to Pages.

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

## Company data

Edit `src/data/site.js` for contact fields (phone, address, hours, WhatsApp, socials).  
Edit `src/data/projects.js` for the project list.