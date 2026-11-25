# Saloon Velora — Luxury Salon Website

A single-page luxury salon website for **Velora**, Colombo, with a 3D animated experience section, an online booking form and an **AI Beauty Assistant** powered by Google Gemini. Built by **One Billion Labs**.

- **Firebase Hosting site:** `testsaloonvelora` (project `b---saloon-velora`)
- **Contact shown on the site:** hello@velorasaloon.com · +94 77 123 4567 (placeholder details — replace before launch)

---

## Table of contents

1. [Features](#features)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Prerequisites](#prerequisites)
5. [Run locally](#run-locally)
6. [Environment variables](#environment-variables)
7. [Available scripts](#available-scripts)
8. [Editing content](#editing-content)
9. [Build and deploy (Firebase Hosting)](#build-and-deploy-firebase-hosting)
10. [Troubleshooting](#troubleshooting)

---

## Features

The page is one long scroll made of these sections (in order):

| Section | Component | What it does |
|---|---|---|
| Header | `Header.tsx` | Logo and navigation to each section |
| Hero | `Hero.tsx` | Full-screen opening with call-to-action |
| About | `About.tsx` | The salon's story |
| 3D experience | `ExperienceThree.tsx` | Animated Three.js scene |
| Services | `Services.tsx` | Precision Couture Cut, Diamond Glow Facial, Artisan Gel Sculpting, Editorial Makeup, Royal Balinese Spa, Silk Protein Therapy |
| Gallery | `Gallery.tsx` | Photo grid |
| AI Beauty Assistant | `BeautyAssistant.tsx` | Visitors ask beauty questions and get answers from Gemini (`gemini-3-flash-preview`) |
| Testimonials | `Testimonials.tsx` | Client reviews |
| Booking form | `BookingForm.tsx` | Appointment request form (shows a confirmation message; not yet connected to a backend) |
| Contact | `Contact.tsx` | Location, phone, email |
| Footer | `Footer.tsx` | Links and copyright |

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript 5.8 |
| 3D | Three.js 0.182 |
| AI | Google Gemini via `@google/genai` |
| Styling | Tailwind CSS (CDN) |
| Fonts | Playfair Display, Poppins |
| Build tool | Vite 6 |
| Hosting | Firebase Hosting |

## Project structure

```
1B---Saloon-Velora/
├── index.html               # HTML shell, Tailwind CDN, fonts
├── index.tsx                # React entry point
├── App.tsx                  # Assembles all sections
├── types.ts
├── components/
│   ├── Header.tsx  Hero.tsx  About.tsx
│   ├── ExperienceThree.tsx  # Three.js scene
│   ├── Services.tsx  Gallery.tsx  Testimonials.tsx
│   ├── BeautyAssistant.tsx  # Gemini chat
│   ├── BookingForm.tsx  Contact.tsx  Footer.tsx
├── firebase.json            # Hosting: serves dist/, SPA rewrite
├── .firebaserc              # Firebase project alias
├── vite.config.ts           # Port 3000, injects GEMINI_API_KEY
├── tsconfig.json
└── package.json
```

## Prerequisites

| Tool | Version | Check |
|---|---|---|
| [Node.js](https://nodejs.org) | 18 or newer (20 LTS recommended) | `node -v` |
| npm | comes with Node.js | `npm -v` |
| Git | any recent version | `git --version` |
| Google Gemini API key | free from [Google AI Studio](https://aistudio.google.com/apikey) | — |
| Firebase CLI | only to deploy | `firebase --version` |

## Run locally

```bash
# 1. Clone the repository
git clone https://github.com/harshalekamge/1B---Saloon-Velora.git
cd 1B---Saloon-Velora

# 2. Install dependencies
npm install

# 3. Add your Gemini API key
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env.local

# 4. Start the development server
npm run dev
```

Open **http://localhost:3000**.

Windows PowerShell: `Set-Content .env.local "GEMINI_API_KEY=your_gemini_api_key_here"`

## Environment variables

`vite.config.ts` reads **`GEMINI_API_KEY`** from `.env.local` (or `.env`) and exposes it to the app as `process.env.API_KEY`.

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | For the AI Beauty Assistant | Google Gemini API key |

Without the key the whole site still works; only the assistant returns an error.

> **Security:** `.env.local` is ignored by Git — keep keys there. The `.env` file currently committed to this repository contains an API key under the unused name `VITE_API_KEY`; that key should be revoked in Google AI Studio and the file removed from the repository. Also restrict your key to your website's domain in Google Cloud Console, because Vite bakes it into the browser bundle.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload on port 3000 |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the build at http://localhost:4173 |

## Editing content

| What | Where |
|---|---|
| Services, prices, descriptions | `components/Services.tsx` |
| Hero headline | `components/Hero.tsx` |
| Gallery images | `components/Gallery.tsx` |
| Reviews | `components/Testimonials.tsx` |
| Phone, email, address | `components/Contact.tsx`, `components/Footer.tsx` |
| AI assistant personality / instructions | `components/BeautyAssistant.tsx` |
| Booking form behaviour | `handleSubmit` in `components/BookingForm.tsx` |

## Build and deploy (Firebase Hosting)

```bash
# one-time setup
npm install -g firebase-tools
firebase login

# build and deploy
npm run build
firebase deploy --only hosting
```

`firebase.json` serves `dist/` on the `testsaloonvelora` site and rewrites all routes to `index.html`. Make sure `.env.local` contains `GEMINI_API_KEY` **before** `npm run build`, because the key is added at build time.

## Troubleshooting

| Problem | Fix |
|---|---|
| AI assistant errors | Check `.env.local` has `GEMINI_API_KEY=...` and restart `npm run dev` |
| 3D section is blank | Your browser or device has WebGL disabled; try Chrome or Edge |
| Unstyled page | Tailwind loads from a CDN — check your internet connection |
| `firebase deploy` asks for a project | Run `firebase use --add` and select the Velora project |
| `Port 3000 is already in use` | `npm run dev -- --port 3001` |

---

Website by One Billion Labs · © Saloon Velora
