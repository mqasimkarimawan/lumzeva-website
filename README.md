# LumZeva

A responsive storefront starter for LumZeva, styled in emerald green and gold. Product enquiries open WhatsApp with a pre-filled message.

## Preview and publishing

The site deploys to GitHub Pages when changes are pushed to `main`. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions** if it is not already selected. The first deployment may take a few minutes; its public URL will appear in the Pages settings and the Actions run.

## Customize the storefront

- Edit `index.html` to change the brand copy, product names, and sections.
- Replace the illustrated SVGs in `assets/` with your own product photos when ready. Keep the filenames or update the image paths in `index.html`.
- Edit `styles.css` to change colors, layout, and typography.
- `script.js` contains the WhatsApp Business number and creates product-specific order messages. Update `whatsappNumber` there if your number changes. It is currently configured with the business number provided for the public site.
- Replace or add product cards in `index.html` to match your actual range; prices and stock are intentionally not assumed.

The site uses plain HTML, CSS, and JavaScript, so no build tools or package installation are needed.
