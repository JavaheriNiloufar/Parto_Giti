# Parto Giti International Co. · پرتوگیتی بین‌الملل

Bilingual corporate website (Persian default, English via header switcher).

- **Stack:** React 19, Vite 7, React Router 7
- **Hosting:** GitHub Pages (`/Parto_Giti/` base path)
- **Live site:** https://javaheriniloufar.github.io/Parto_Giti/

## Local development

```bash
npm install
npm run dev
```

Persian home: http://localhost:5173/fa  
English home: http://localhost:5173/en

## Quotation requests (WhatsApp)

Product and quotation forms open WhatsApp with a pre-filled message. The customer must press **Send** in WhatsApp.

WhatsApp number is configured in `src/config/whatsapp.js` (and mirrored in `src/data/site.js` for the floating button).

## Contact and business inquiry

Contact and inquiry forms open the visitor’s email app with a pre-filled message to **javaheriniloufar23@gmail.com**.

## Deploy

Push to `main`. GitHub Actions runs `npm run build:pages` and publishes `dist` to Pages.

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

## Company data

Edit `src/data/site.js` for phone, address, hours, and socials.