# WonderNest Learning (New Dawn Kids)

Free, inclusive, accessible learning website for children, parents, teachers, and caregivers.

## How to Publish to GitHub Pages

1. Extract this zip into the root of your `newdawnkids.github.io` repository so that `.github/workflows/deploy.yml` and `site/` sit directly at the repo root.
2. Push to `main`:
   ```powershell
   git status
   git add .
   git commit -m "Update site with WonderNest Learning interface"
   git push
   ```
3. In GitHub, go to **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to turn green, then open `https://newdawnkids.github.io/`.
