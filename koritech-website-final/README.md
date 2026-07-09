# Koritech Learning Systems — Website

Official website for **Koritech Learning Systems**, a Kenyan education
technology company based in Gilgil, Nakuru County.

> Building Digital Learning Systems for Modern Schools

## Stack

- Next.js 14 (App Router)
- Tailwind CSS 3
- lucide-react icons
- Fully responsive, mobile-first, SEO-ready

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. Import the repository at vercel.com — no extra configuration needed.
3. Deploy.

## Before going live

- WhatsApp button is already set to 0786578372 (wa.me/254786578372).
- **Favicon / logo:** add `app/icon.png` (any square PNG) and Next.js will
  use it automatically as the favicon.
- The contact form opens the visitor's email app with a prefilled message
  to hkorir91@gmail.com — no backend required.

## File structure

```
koritech-website/
├── app/
│   ├── globals.css       # Tailwind + signature "margin rule" styles
│   ├── layout.jsx        # SEO metadata, fonts
│   └── page.jsx          # Assembles all sections
│   └── sample-school/
│       └── page.jsx      # Live demo school website (Mwangaza Hills)
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── WhyKoritech.jsx
│   ├── ExamPilot.jsx     # Featured product band
│   ├── Portfolio.jsx
│   ├── Clients.jsx
│   ├── Contact.jsx       # Form + WhatsApp placeholder
│   └── Footer.jsx
├── tailwind.config.js    # Navy / gold / red brand palette
├── next.config.mjs
├── postcss.config.js
├── jsconfig.json
└── package.json
```
