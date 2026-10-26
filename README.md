# Sketchly App Official Website & Google Play Compliance Portal

This folder (`website-ai-color-app`) is a fully self-contained, responsive website and legal compliance portal designed for publishing **Sketchly: AI Color & Sketch** (`com.taptap.sketchly`) to the **Google Play Store**.

---

## 📁 Website Structure & Included Pages

| Page File | Page Name & Purpose | Where to Enter in Google Play Console |
|-----------|---------------------|---------------------------------------|
| [`index.html`](./index.html) | **Main Landing Page**<br>App showcase, hero section, features (Camera to sketch, Skia canvas, 3D parallax, AI bedtime story, PDF coloring book creator, jigsaw puzzles), download button, and FAQ. | Main Website URL / App details |
| [`privacy-policy.html`](./privacy-policy.html) | **Official Privacy Policy**<br>Full disclosures for Camera permission, photo processing, local storage, children's privacy (COPPA / GDPR-K), zero personal tracking, and user rights. | **Policy & Programs > Privacy Policy URL** |
| [`data-deletion.html`](./data-deletion.html) | **Data Deletion & Privacy Rights**<br>Step-by-step in-app data deletion guide + web request form + policy explanation. | **App Content > Data Safety > Account / Data Deletion URL** |
| [`terms.html`](./terms.html) | **Terms and Conditions**<br>License, user artwork ownership, Sketchly Pro subscription details, and acceptable use policy. | Terms of Service link in store listing |
| [`family-safety.html`](./family-safety.html) | **Kids & Family Safety Policy**<br>COPPA certification details, parental screen-time timer guide, and family safety statement. | Target Audience & Content section |
| [`support.html`](./support.html) | **Support & Help Center**<br>Troubleshooting guides, FAQs, pre-formatted email support form, and developer contact (`taptapcreate43@gmail.com`). | Store Settings > Developer Contact Email & Website |

---

## 🚀 How to Host This Website for Free (Takes 2 Minutes)

You can host this entire static website for free on any platform:

### Option A: GitHub Pages (Recommended)
1. In your GitHub repository, create a branch (or folder) or push the contents of `website-ai-color-app` to a separate repo (e.g., `sketchly-website`).
2. Go to repository **Settings > Pages**.
3. Under **Branch**, select `main` and root `/`.
4. Click **Save**. Your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

### Option B: Netlify (Drag & Drop - 30 Seconds)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `website-ai-color-app` folder directly into your browser.
3. You immediately get a live HTTPS URL like `https://sketchly-app.netlify.app`.

### Option C: Vercel
1. Run `npx vercel` inside `website-ai-color-app`, or link via GitHub.
2. It will deploy automatically with global CDN and SSL.

---

## 📋 What URLs to Input in Google Play Console

Once hosted (for example at `https://sketchly-app.netlify.app`), enter these exact links:

- **Privacy Policy URL**:
  `https://sketchly-app.netlify.app/privacy-policy.html`
- **Account / Data Deletion URL**:
  `https://sketchly-app.netlify.app/data-deletion.html`
- **Developer Website**:
  `https://sketchly-app.netlify.app`
- **Developer Email**:
  `taptapcreate43@gmail.com`

---

## 🛡️ Google Play Safety & Compliance Checklist Covered
- [x] **Camera Permission Justification**: Clearly disclosed that camera is only used for photo-to-sketch line art generation with direct user trigger.
- [x] **Children's Privacy (COPPA)**: Certified no personal data collection from minors under 13.
- [x] **Data Safety / Deletion Link**: Dedicated page explaining 1-click in-app deletion (`Settings > Advanced > Clear All Data`) and online request form.
- [x] **Contact Information**: Clear developer identity (`Tap Tap Projects`) and support email.
- [x] **Zero modifications to existing React Native / Expo app code**.
