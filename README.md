<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1jjExcEheUDVFHQEf-tKzZQzWDRqj6jVw

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Image Setup

To resolve image loading errors, you must structure your project as follows:

1.  **Create a `public` folder** in the root of your project (same level as `index.html`).
2.  **Create an `images` folder** inside `public`.
3.  **Move/Place your images** into `public/images/`.

**Required file structure:**
- `public/images/digital_product_masterclass_bundle.png`
- `public/images/digital_product_masterclass_checklist.png`
- `public/images/digital_product_masterclass_resources.png`
- `public/images/digital_product_masterclass_mindmap.png`
- `public/images/lesego.jpg` (The profile picture)

The app is updated to look for images at `/images/...`, which maps to `public/images/...` automatically.