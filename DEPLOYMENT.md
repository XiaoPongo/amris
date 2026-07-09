# Deploying Amri's to GitHub Pages

This guide walks you through hosting the Amri's website on GitHub Pages — **free, static, and automatic**.

---

## Prerequisites

- A [GitHub](https://github.com) account
- The project files you downloaded
- (Optional) [Node.js 20+](https://nodejs.org) installed locally if you want to test the build before pushing

---

## Step 1 — Create a GitHub repository

1. Go to **[github.com/new](https://github.com/new)**
2. **Repository name**: Choose one of these two options:

   | Option | Repo name | Your site URL | Best for |
   |--------|-----------|---------------|----------|
   | **A** (recommended) | `amris` (or any name) | `https://YOUR_USERNAME.github.io/amris/` | Project sites |
   | **B** (root) | `YOUR_USERNAME.github.io` | `https://YOUR_USERNAME.github.io/` | Custom root domain |

3. Set to **Public** (GitHub Pages for free accounts requires public repos)
4. **Do NOT** initialize with README, .gitignore, or license (the project already has these)
5. Click **Create repository**

---

## Step 2 — Push the project to GitHub

Open a terminal in the project folder (where `package.json` is) and run:

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit — Amri's luxury fashion house"

# Add your GitHub repository as the remote
# Replace YOUR_USERNAME and REPO_NAME with your actual values
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

**Example** (if your username is `amritha` and repo is `amris`):
```bash
git remote add origin https://github.com/amritha/amris.git
git push -u origin main
```

> **Note:** If the project already has a `node_modules/` folder, the `.gitignore` will automatically exclude it. You do **not** need to delete it — it just won't be uploaded.

---

## Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub
2. Click the **Settings** tab
3. In the left sidebar, click **Pages**
4. Under **Source**, select **GitHub Actions** (not "Deploy from a branch")
5. That's it — the workflow file at `.github/workflows/deploy.yml` handles everything automatically

---

## Step 4 — Wait for the build

1. Go to the **Actions** tab in your repository
2. You'll see a workflow called **"Deploy to GitHub Pages"** running
3. It takes about **2–3 minutes** to:
   - Install dependencies
   - Build the static site
   - Deploy to GitHub Pages
4. When the green checkmark ✅ appears, your site is live!

---

## Step 5 — Visit your site

Your site will be available at:

- **If repo is named `amris`** → `https://YOUR_USERNAME.github.io/amris/`
- **If repo is named `YOUR_USERNAME.github.io`** → `https://YOUR_USERNAME.github.io/`

> The GitHub Actions workflow automatically detects your repo name and sets the correct `basePath`, so all images, CSS, and links work whether you use a project page or a root page.

---

## How updates work

Every time you push changes to the `main` branch, GitHub Actions automatically rebuilds and redeploys the site. Just:

```bash
git add .
git commit -m "Update: describe your change"
git push
```

Then check the **Actions** tab to watch the deployment.

---

## Optional — Use a custom domain (e.g. amris.in)

1. Buy a domain from any registrar (GoDaddy, Namecheap, etc.)
2. In your GitHub repo: **Settings → Pages → Custom domain** → enter `amris.in`
3. At your domain registrar, add these DNS records:
   ```
   Type: A     Host: @   Value: 185.199.108.153
   Type: A     Host: @   Value: 185.199.109.153
   Type: A     Host: @   Value: 185.199.110.153
   Type: A     Host: @   Value: 185.199.111.153
   Type: CNAME Host: www Value: YOUR_USERNAME.github.io
   ```
4. Wait for DNS to propagate (can take up to 48 hours, usually faster)
5. Check **Enforce HTTPS** in the Pages settings

When using a custom domain, the `basePath` is automatically empty (root), so no config changes are needed.

---

## Troubleshooting

### The workflow fails
- Go to **Actions** tab → click the failed run → check the logs
- Most common issue: a syntax error in the code. Fix it, commit, and push again.

### Page loads but styles/images are broken
- This happens if the `basePath` isn't set correctly. The workflow handles this automatically, but if you see broken assets, verify the workflow ran successfully.
- If you're using a **custom domain**, make sure you've removed the `BASE_PATH` from the workflow or set it to empty (custom domains serve from root).

### 404 on the main page
- Make sure you selected **GitHub Actions** as the Pages source (not "Deploy from a branch")
- Make sure the workflow has completed successfully (green checkmark in Actions tab)

### Want to test the build locally before pushing?
```bash
# Install dependencies (first time only)
npm install

# Build the static site
npm run build

# The `out/` folder now contains the full static site
# You can open out/index.html directly in a browser, or serve it:
npx serve out
```

---

## What's in this project

```
amris/
├── .github/workflows/deploy.yml   ← Auto-deploys to GitHub Pages on push
├── .gitignore                     ← Excludes node_modules, .next, etc.
├── .nojekyll                      ← Tells GitHub Pages not to use Jekyll
├── next.config.ts                 ← Static export config with basePath support
├── package.json                   ← Scripts: npm run build → generates out/
├── public/
│   ├── images/                    ← All luxury editorial photos
│   ├── logo-amris.svg             ← Official Amri's wordmark
│   ├── logo-amri-monogram.svg     ← Official Amri's "A" monogram
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── app/                       ← Next.js app (layout, page, globals.css)
    ├── views/                     ← HomeView, DrupatiVasthraView, CrochetView
    └── components/                ← Luxury UI components (cursor, loader, etc.)
```
