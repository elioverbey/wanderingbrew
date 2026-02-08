# The Wandering Brew

Mobile espresso bar website — built with Jekyll for GitHub Pages.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

Then visit `http://localhost:4000`

## Deploy to GitHub Pages

1. Create a new repo on GitHub (e.g. `wanderingbrew.co` or `the-wandering-brew`)
2. Push this directory to the repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your GitHub repo
4. Under "Build and deployment", select **Source: Deploy from a branch**
5. Select **Branch: main** and folder **/ (root)**
6. Click Save

Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`

## Custom Domain (wanderingbrew.co)

1. In your repo, go to **Settings → Pages → Custom domain**
2. Enter `wanderingbrew.co` and save
3. At your domain registrar, add these DNS records:
   - **A records** pointing to GitHub's IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - **CNAME record**: `www` → `YOUR_USERNAME.github.io`
4. Check "Enforce HTTPS" in GitHub Pages settings

## Structure

```
├── _config.yml          # Site config
├── _layouts/
│   └── default.html     # Base HTML layout
├── _includes/
│   ├── nav.html         # Navigation
│   ├── hero.html        # Hero section
│   ├── illustration.html # SVG illustration
│   ├── about.html       # About section
│   ├── packages.html    # Pricing packages
│   ├── faq.html         # FAQ accordion
│   ├── faq-schema.html  # FAQ structured data
│   ├── waitlist.html    # Waitlist signup
│   ├── footer.html      # Footer
│   └── structured-data.html # Business schema
├── assets/
│   ├── css/style.css    # All styles
│   └── js/main.js       # FAQ toggle + form
├── index.html           # Main page
├── Gemfile              # Ruby dependencies
└── CNAME                # Custom domain
```

---

A Sambar LLC venture · Founded by Eli & Bekah · Garner, NC
