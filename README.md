# WonderNest Learning (New Dawn Kids) — v4 (Wave 1 Printables + DevOps)

Interactive, bite-sized learning app for kids, parents, and teachers—now with **Wave 1 Free Printables** (Mathematics, Inclusive Learning, and Parent/Teacher Corners) plus **DevOps guardrails**.

## What's New in v4
- **Wave 1 Printable Library & Live Sheet Builder** (inside `site/printables.js` + `site/index.html`):
  - **Mathematics:** Addition, Subtraction, Multiplication, Division, Before/After Numbers, Missing Numbers, Number Patterns, and Mental Math challenges (Grades 1–3, Large Print, Answer Key, and clean print-to-PDF).
  - **Inclusive Learning:** Printable **First–Then Boards**, **Visual Daily Schedules**, **Morning/Bedtime/Hygiene Routine Cards**, and **Emotion Check-In Sheets** (educational supports, not medical/diagnostic tools).
  - **Parent & Teacher Corner:** Printable **Reading Trackers**, **Reward Charts**, **Exit Tickets**, and **Brain Break Cards**.
- **DevOps & Quality Additions** (zero cost):
  - **Multi-stage GitHub Actions pipeline** (`.github/workflows/deploy.yml`): runs `npm test` and `python build.py` as a `verify` gate before deploying `./site` to GitHub Pages.
  - **Local Pre-Commit Hook** (`scripts/install-hooks.sh` & `scripts/pre-commit`): catches broken references, missing SEO files, and runs `npm test` before commits.
  - **Makefile** (`Makefile`): one-command `make test`, `make build`, `make lint`, and `make serve` for local development.
  - **Dependabot Config** (`.github/dependabot.yml`): automated free dependency/Action updates.

## How to Publish to GitHub Pages
1. Extract this zip into the root of your `newdawnkids.github.io` repository.
2. Push to `main`:
   ```powershell
   git status
   git add .
   git commit -m "Upgrade to WonderNest v4 (Wave 1 printables + DevOps)"
   git push
   ```
3. In GitHub, go to **Settings -> Pages -> Build and deployment** and confirm **Source** is set to **GitHub Actions**.
4. Watch the **Actions** tab (`verify` -> `build` -> `deploy`) turn green, then visit `https://newdawnkids.github.io/`.
