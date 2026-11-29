# Anu Mizan Managed Care Hospital Systems — Official Website

Production-ready, bilingual (English & Bengali), fully responsive hospital website built for direct deployment on **GitHub Pages** (`https://github.com/HMtahmid/anu-mizan-hospital`).

## Live URL (after enabling GitHub Pages)
`https://hmtahmid.github.io/anu-mizan-hospital/`

## Quick Upload & Go-Live Steps (No Coding / No Build Required)
1. Extract the ZIP archive on your computer.
2. Open your GitHub repository: `https://github.com/HMtahmid/anu-mizan-hospital`.
3. Click **Add file → Upload files**.
4. Select **all HTML/config files and the `assets` folder** inside the extracted folder and drag-and-drop them into GitHub, then click **Commit changes**.
5. Go to repository **Settings → Pages**.
6. Under **Build and deployment → Source**, choose **Deploy from a branch**, select branch **`main`** and folder **`/ (root)`**, then click **Save**.
7. Within 1–2 minutes, your website will be live at `https://hmtahmid.github.io/anu-mizan-hospital/`.

## Editing Hospital Info, Doctors & Test Prices
All hospital data (contact numbers, services, departments, diagnostic tests, doctor roster, gallery photos, and FAQs) is centrally managed in a single file:
- `assets/js/data.js`

To connect a live backend or webhook for appointment and contact forms, set `appointmentEndpoint` and `contactEndpoint` at the top of `assets/js/data.js`.
