# 🚀 Startup Bana

Startup ideas, funding journey aur roadmap ke saath apna startup shuru karne ka ek simple web app.

## Features
- **Dashboard** — saved ideas, funding readiness, estimated cost aur revenue goal
- **Startup Ideas** — search aur category filters (EdTech, Fashion, Marketing, Community, Cleantech, FoodTech), Save Idea aur Details modal
- **Funding Zone** — Bootstrapping se Venture Capital tak ki journey, eligibility checklist se readiness %
- **Roadmap** — step-by-step checklist
- Progress browser ke `localStorage` mein save hota hai

> Funding Zone sirf educational guidance deta hai. Funding guaranteed nahi hai.

## Run locally
Koi build step nahi hai. `index.html` ko browser mein kholo, ya:

```bash
python3 -m http.server 8000
```

phir http://localhost:8000 kholo.

## GitHub Pages par deploy
1. GitHub par naya repository banao (jaise `startup-bana`).
2. Saari files upload karo ya push karo:
   ```bash
   git init
   git add .
   git commit -m "Startup Bana first version"
   git branch -M main
   git remote add origin https://github.com/<your-username>/startup-bana.git
   git push -u origin main
   ```
3. Repo ke **Settings → Pages** mein Source: `main` branch, `/ (root)` chuno.
4. Kuch minute baad site `https://<your-username>.github.io/startup-bana/` par live hogi.

## Tech
Plain HTML, CSS aur JavaScript. Font: Poppins (Google Fonts).
