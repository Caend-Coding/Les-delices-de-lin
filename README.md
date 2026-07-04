# Les Délices de Lin 🍪

A rustic, go-live-ready website for a home bakery selling cookie boxes and cakes.
Pure HTML/CSS/JS — no build step, no dependencies, no database. Host it anywhere.

## What's inside

- **Animated unboxing hero** — a kraft cookie box opens (on scroll or click) and the three
  signature flavours float out: Matcha & White Choc, Christmas Sugar Cookies, Classic Chocolate Chip.
- **Shop** — cookie boxes (6 / 12 / Sharing Trio) plus cakes & bakes (banana bread, carrot cake,
  lemon drizzle, brownies, cinnamon rolls).
- **Basket & checkout** — a working cart (saved in the browser) that sends the completed order
  via **WhatsApp or email**. No payment gateway needed — perfect for a home bakery where you
  confirm each order personally.
- **Rustic design** — kraft paper textures, washi-tape cards, baker's twine, handwritten accents.

## Before going live — 2 minutes of setup

Open [js/main.js](js/main.js) and edit the `CONFIG` block at the top:

```js
const CONFIG = {
  whatsapp: "23052500000",            // ← your WhatsApp number, digits only, with country code
  email: "hello@lesdelicesdelin.mu",  // ← your real email
  currency: "Rs",
};
```

Prices and products live in the `PRODUCTS` array in the same file — edit names, descriptions
and prices freely; the site re-renders from that list.

## Run it locally

Just open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
# or: npx serve .
```

## Go live (free options)

- **Netlify** — drag the folder onto https://app.netlify.com/drop
- **GitHub Pages** — push the repo, enable Pages in settings
- **Vercel** — `npx vercel` from this folder

Then point a custom domain (e.g. `lesdelicesdelin.mu`) at it from your host's dashboard.

## Later, if the hobby grows

- Swap the SVG illustrations for real photos: replace the `ART` entries / `product-art` blocks.
- Add online payment by linking each product to a Stripe Payment Link or juice/MCB Juice details
  in the order confirmation.
