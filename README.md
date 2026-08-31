# IHVI LLC Website

Production website for IHVI LLC — flatbed freight transportation.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Quote form integration

The contact form posts to `/api/quote`. Until an email provider is configured
(`RESEND_API_KEY`, `SMTP_HOST`, or `FORMSPREE_ID`), the API returns a clear
error and does **not** fake a successful submission. Users are directed to
phone/email.

## Company facts source

Verified company details live in `src/lib/company.ts`. Do not invent fleet
size, certifications, testimonials, or statistics.
