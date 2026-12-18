# Abdul Wahid: AI/ML Developer

This repository is the source code of my **personal portfolio website**, not a starter template or a sample project.

![Abdul Wahid: AI/ML Developer](./readme-card.png)

**Live site:** [www.abdulwahid.me](https://www.abdulwahid.me)

## About me

I'm Abdul Wahid, an Artificial Intelligence undergraduate at **COMSATS University Islamabad, Attock Campus** (BS AI, 2024–2028, currently in my 5th semester). From July to September 2026 I completed a Machine Learning internship at **Ezitech Institute, Islamabad**, working on healthcare ML with XGBoost/LightGBM, MLflow experiment tracking, and SHAP-based explainability served through FastAPI.

My focus is practical machine learning: explainable AI (XAI), MLOps, and building full-stack applications around models.

## What's on the site

- **Home**: introduction and selected work
- **Projects**: case studies with approach, evaluation, and limitations
- **Writing**: technical articles on ML evaluation and explainability
- **About**: experience, education, certificates, and live GitHub activity charts
- **CV**: print-ready CV with PDF download
- **Links & Contact**: profiles and a contact form

## Features

- **Case-study project pages**: every project documents the problem, the approach, measured results, and honest limitations, not just screenshots
- **Intro loader and reading progress**: a short branded loader on first visit, a scroll progress bar, and a header that hides on scroll down and returns on scroll up
- **Scroll-reveal motion**: sections and cards appear one by one as you scroll, with reduced-motion support for users who prefer it
- **Live GitHub activity**: the About page renders my real GitHub contribution and language charts, animated on scroll
- **Light and dark themes**: a toggle in the header, with matching theme colours for the browser chrome
- **Responsive by design**: fluid layouts that scale from phones to wide desktops, with touch-friendly targets
- **Print-ready CV**: the CV page prints cleanly to PDF
- **Contact form**: messages delivered by email via Resend (requires domain verification in production)

## Featured projects

- **Apna Kiryana**: a WhatsApp ordering system for a kiryana and wholesale store, built in one day at COMBITS HackSphere '26 Round 2 (10th place). The model only reads the order; stock, bulk pricing and credit rules are computed in code: [apna-kiryana.vercel.app](https://apna-kiryana.vercel.app)
- **WhyRisk**: healthcare risk prediction platform (built during my Ezitech internship as MediSight, since rebuilt and renamed): benchmarked classifiers with MLflow tracking and SHAP explanations, live at [whyrisk.vercel.app/welcome](https://whyrisk.vercel.app/welcome)
- **DigitNet**: a neural network written by hand in NumPy (98.97% on MNIST) that reads handwritten digits live in the browser, by mouse or in the air on a webcam, with a 'not a digit' rejection class: [drawdigits.vercel.app](https://drawdigits.vercel.app)
- **Plan Banao**: an agent system built at MTM Hackathon '26 that turns scattered messages in English and Roman Urdu into a complete, validated hackathon plan; the model only reads, every figure is computed and checked in code: [planbanao.vercel.app](https://planbanao.vercel.app)
- **Relief Planner**: a relief-distribution planner built at HackSphere '26 Round 1 (7th of 20+ teams, 88.5/100); a small language model reads the brief, the plan is computed in deterministic Python: [combits-hackathon-2026.vercel.app](https://combits-hackathon-2026.vercel.app)
- **Evently**: an event photo-delivery product; guests find the photos they appear in with one selfie: [evently-abdu1wahid.vercel.app](https://evently-abdu1wahid.vercel.app)
- **Study Hub**: course-resource web app for my FA24-BAI class cohort, 93 files across 6 courses: lecture decks, lab manuals, and AI-generated summaries, quizzes, and viva prep for every file: [fa24-bai.vercel.app](https://fa24-bai.vercel.app)
- **Customer Churn Prediction**: classification study comparing linear, tree-based, and neural models (84% accuracy, 71% F1)
- **NearSend**: private nearby file sharing between devices, no accounts or cloud uploads (WebRTC)
- **Predictly**: Pakistani real-estate valuation dashboard with transparent estimate context

## Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Lucide icons · Resend (contact form) · Deployed on Vercel

Design: Anton for display type, Archivo for body text, Instrument Serif italic for accent words, JetBrains Mono for labels and eyebrows.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production build:

```bash
npm run build
npm run start
```

## Project structure

```
app/          # routes: home, projects, writing, about, cv, contact, links
components/   # shared UI: header, footer, reveal, project cards
content/      # site content: profile, projects, articles (edit here)
public/       # images, icons, CV, and static assets
```

Content lives in `content/`: updating a project or article is a data edit, not a layout change.

## Connect

- Portfolio: [www.abdulwahid.me](https://www.abdulwahid.me)
- GitHub: [github.com/abduIwahid](https://github.com/abduIwahid)
- LinkedIn: [linkedin.com/in/abdu1wahid](https://www.linkedin.com/in/abdu1wahid)
- Email: [contact@abdulwahid.me](mailto:contact@abdulwahid.me)
