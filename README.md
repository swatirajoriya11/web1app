# 🚀 Startup Bana

Startup ideas, funding journey, pitch notes, founder profile aur step-by-step roadmap ke saath apna startup shuru karne ka ek simple single-page web app.

## ✨ Features
- **Sign In / Sign Up & Guest Mode** — Login, Sign Up, Demo Account fill, ya Guest mode ke saath turant shuru karein; session aur data `localStorage` mein save hota hai.
- **Dashboard** — Saved ideas count, funding readiness %, quick checklist, aur editable Estimated Startup Cost & Monthly Revenue Goal.
- **Startup Ideas** — Search bar, category filters (`All`, `EdTech`, `Fashion`, `Marketing`, `Community`, `Cleantech`, `FoodTech`), **Apna Idea Add Karo** modal, Save Idea, aur Details modal.
- **Funding Zone** — Bootstrapping se Venture Capital tak ki journey aur eligibility checklist se live Funding Readiness %.
- **Roadmap** — Step-by-step startup launch checklist with completion tracking.
- **Pitch & Notes** — Startup name, one-line tagline, problem, solution aur extra notes save karne ka page.
- **Founder Profile** — Apna naam, role, startup name, city, skills aur bio edit karein (header avatar aur naam automatically update hote hain).

> ⚠️ **Note:** Funding Zone sirf educational guidance deta hai. Funding guaranteed nahi hai.

## 📁 Project Structure
- `index.html` — Auth screen, app layout, navigation drawer, modals aur views ka structure
- `style.css` — Responsive styling, cards, timelines aur theme variables
- `script.js` — Hash routing, auth logic, state management aur `localStorage` persistence
- `README.md` — Project documentation

## 💻 Run Locally
Koi build step ya backend setup zaroori nahi hai. `index.html` ko directly browser mein kholein, ya local server chalayein:

```bash
python3 -m http.server 8000
