# Aakhada Gym — Website

A responsive, multi-page static website for **Aakhada Gym** in Rajbansi Nagar, Patna, Bihar 801103.

Built with clean **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no backend, no build step required. Ready to deploy directly on **GitHub Pages**.

## Pages Included

- `index.html` — Home (Hero, Highlights, About Preview, Facilities Preview, Membership Preview, Recovery & Wellness Preview, Why Choose Aakhada Gym, CTA)
- `about.html` — About Aakhada Gym, Fitness Philosophy, Training Approach, Why Choose Us, Facilities Overview
- `facilities.html` — Complete Facilities + Dedicated Steam Bath, Ice Bath & Sauna Bath Wellness Section
- `membership.html` — Monthly (1 Month), Quarterly (3 Months), Half-Yearly (6 Months — Recommended), Annual (12 Months) + FAQ Accordion
- `training.html` — Training Programs & Personal Training Highlight
- `gallery.html` — Filterable Photo Gallery with Keyboard-Accessible Lightbox
- `contact.html` — Click-to-Call, WhatsApp Enquiry Composer, Google Maps Link & Embed

## Business Details

- **Business Name:** Aakhada Gym
- **Address:** Raj Commercial Complex, Sabji Mandi, RKM Rd, Shivpuri, Rajbansi Nagar, Patna, Bihar 801103
- **Phone:** +91 8789525102
- **WhatsApp:** `https://wa.me/918789525102`
- **Google Maps:** `https://www.google.com/maps/place/Aakhada+Gym/@25.6166898,85.1096648,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed59e71c767db5:0x9c0e4f3f1affd91b!8m2!3d25.6166898!4d85.1096648!16s%2Fg%2F11xdty125_`

## How to Deploy on GitHub Pages

1. **Create a GitHub repository** on [GitHub](https://github.com) (e.g., `aakhada-gym`).
2. **Upload the complete project** so that `index.html`, the other HTML files, `robots.txt`, `sitemap.xml`, and the `assets/` folder are at the root of the repository.
3. Open your repository **Settings**.
4. In the left sidebar, click **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose the **`main`** branch.
7. Select the **`/ (root)`** folder.
8. Click **Save**.
9. Wait a minute or two for GitHub Pages to build and deploy your site.
10. Open the published GitHub Pages URL (`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/`).

## Post-Deployment SEO Checklist

- Replace `USERNAME` and `REPOSITORY-NAME` in the canonical `<link rel="canonical">` tags across all 7 HTML files, in `robots.txt`, and in `sitemap.xml` with your live GitHub Pages URL (or custom domain).
- Confirm current availability and access details for **Steam Bath**, **Ice Bath**, and **Sauna Bath** before removing the availability notice on `facilities.html` and `index.html`.
- Update membership pricing text in `membership.html` and `index.html` whenever you wish to publish exact fees.

## Project Structure

```text
Aakhada-Gym/
├── index.html
├── about.html
├── facilities.html
├── membership.html
├── training.html
├── gallery.html
├── contact.html
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   ├── hero.jpg
    │   ├── gym-interior.jpg
    │   ├── strength-training.jpg
    │   ├── weight-training.jpg
    │   ├── cardio.jpg
    │   ├── functional-training.jpg
    │   ├── personal-training.jpg
    │   ├── fitness-guidance.jpg
    │   ├── steam-bath.jpg
    │   ├── ice-bath.jpg
    │   ├── sauna-bath.jpg
    │   ├── cta-banner.jpg
    │   └── gallery/
    └── icons/
        └── favicon.svg
```
