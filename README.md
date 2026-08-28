# 🏛️ Sri Lanka District Land Revenue Management System
### Ratnapura & Kegalle Districts (රත්නපුර සහ කෑගල්ල ප්‍රාදේශීය ලේකම් කොට්ඨාශ 29)

A modern, responsive, bilingual (Sinhala & English) web application interface for managing land revenue, annual estimates, lease tax registers, and overdue fines across 29 Divisional Secretariat divisions.

---

## 🚀 GitHub Pages Live Deployment Instructions

This repository is **100% compatible with GitHub Pages** (Static HTML5/CSS3/JavaScript). No server configuration or build step is required.

### Step 1: Create a GitHub Repository
1. Go to [GitHub - Create New Repository](https://github.com/new).
2. Repository Name: `land-revenue-portal` (or any preferred name).
3. Select **Public** (or Private with GitHub Pro for GitHub Pages).
4. Click **Create repository**.

### Step 2: Push your local code to GitHub
Run the following commands in your terminal:

```bash
git init
git add .
git commit -m "Initial commit - Land Revenue Portal Web Interface"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/land-revenue-portal.git
git push -u origin main
```

### Step 3: Enable GitHub Pages (1-Click Hosting)
1. Go to your GitHub Repository **Settings** tab.
2. Scroll down to **Pages** in the left sidebar.
3. Under **Build and deployment** -> **Source**, select **Deploy from a branch**.
4. Set Branch to `main` / `root` and click **Save**.
5. Your live web app URL will be available in ~60 seconds at:
   👉 **`https://YOUR_GITHUB_USERNAME.github.io/land-revenue-portal/`**

---

## 🌟 Key Features

- **Bilingual Interface**: Seamless real-time toggling between Sinhala (සිංහල) and English.
- **29 DS Divisions Coverage**: Complete financial records and land area metrics across Ratnapura and Kegalle districts.
- **Universal Multi-Keyword Filter**: Filter records by DS Division, GN Division, Owner Name, NIC, File Number, Parcel Lot Number, Valuation, and Arrears Status.
- **Per-Category Analytics & Charts**: Dedicated KPI cards and interactive Canvas charts for:
  - **LTT** - Long Term Lease (දීර්ඝකාලීන බදු)
  - **AT** - Annual Tax / Agri (වාර්ෂික බදු)
  - **HT** - House Tax (නිවාස බදු)
  - **UDT** - Unimproved Land Tax (නොදියුණු ඉඩම්)
  - **WT** - Water & Special Tax (ජල/විශේෂ බදු)
- **Interactive Land Tax & Fine Estimator**: Built-in calculator to estimate 2026 revenue and late penalty fees.
- **Payment Recorder Modal**: Record payments and update summary metrics in real-time.
- **One-Click CSV Export**: Download division matrix reports directly from the browser.

---

## 📁 Repository Structure

```text
├── index.html       # Main HTML5 Application Shell
├── style.css        # Custom Glassmorphic Dark & Light Theme Stylesheet
├── data.js         # Evaluated JSON Data Repository for 29 Divisions & Categories
├── app.js          # Tab Router, Search/Filter Engine, Charts & Payment Logic
├── README.md        # Documentation & Deployment Instructions
└── .gitignore      # Git ignore configuration
```

---

## 🌐 Local Development

To run locally:
```bash
npx serve .
# Or open index.html directly in any web browser
```
Local Host URL: `http://localhost:8080/`
