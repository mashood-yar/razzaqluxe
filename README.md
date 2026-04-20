# Razzaq Luxe — Premium Perfume Website

A production-ready, performance-optimised static website for **Razzaq Luxe**, a premium perfume brand. Vanilla HTML + CSS + JS. Zero frameworks. Zero build tools required for the live site.

---

## 📁 Project Structure

```
razzaq-luxe/
│
├── index.html                  # Main entry point — clean & fully commented
│
├── assets/
│   ├── css/
│   │   └── main.css            # All styles — sectioned with Table of Contents
│   ├── js/
│   │   └── main.js             # All JS — annotated with BACKEND HOOK comments
│   └── images/
│       ├── hero-bottle.webp
│       ├── about-bottle-card.webp
│       ├── about-bottle-circle.webp
│       ├── product-blue.webp
│       ├── product-amber.webp
│       ├── product-desert.webp
│       ├── offer-bottle.webp
│       └── newsletter-decor.webp
│
├── scripts/
│   └── convert-images.js       # One-time PNG→WebP converter (Sharp)
│
├── vercel.json                  # Vercel deployment config + cache headers
├── .gitignore
└── README.md
```

---

## 🚀 Deployment (Vercel)

The site is deployed via **Vercel** from this repository.

1. Push to `main` → Vercel auto-deploys
2. No build step needed — pure static files

### Cache Strategy (via `vercel.json`)
| Asset              | Cache TTL |
|--------------------|-----------|
| Images (WebP)      | 1 year (immutable) |
| CSS                | 1 day |
| JS                 | 1 day |

---

## 🔧 Local Development

Open `index.html` directly in a browser **or** serve locally:

```bash
# Using Node.js (no install needed)
node -e "require('http').createServer((req,res)=>{const fs=require('fs'),p=require('path');const f=p.join('.',req.url==='/'?'/index.html':req.url);const m={'html':'text/html','css':'text/css','js':'text/javascript','webp':'image/webp'};fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();}else{res.writeHead(200,{'Content-Type':m[f.split('.').pop()]||'text/plain'});res.end(d);}});}).listen(3000,()=>console.log('http://localhost:3000'))"
```

---

## 🖼️ Image Conversion (One-Time Setup)

Source PNGs are on `D:\Razzaq Perfume\Assests Razzaq\`. To regenerate WebP files:

```bash
node scripts/convert-images.js
```

**Results:** 45 MB of PNGs → ~170 KB of WebPs (99%+ reduction)

---

## 🔌 Backend Integration Points

All backend hooks are marked with `/* ---- BACKEND HOOK ---- */` comments in `assets/js/main.js`.

### Newsletter Form (`#newsletter-form`)
Located in: `assets/js/main.js` → Section 5

```js
// Replace this stub:
fetch('/api/newsletter', {
  method:  'POST',
  headers: { 'Content-Type': 'application/json' },
  body:    JSON.stringify({ email: email })
})
```

**IDs for easy targeting:**
| Element         | ID               |
|-----------------|------------------|
| Form wrapper    | `newsletter-form`|
| Email input     | `email-input`    |
| Submit button   | `email-submit`   |

### "Let's Talk" Button (`.footer-talk-circle`)
Located in: `assets/js/main.js` → Section 6

Replace `window.location.href = 'mailto:...'` with a contact modal trigger or `/contact` route.

### "Buy Now" Button (`.offer-buy-btn`)
Located in: `index.html` — Section 04. Add `id="buy-now-btn"` and wire to cart/checkout API.

---

## 🎨 Design Tokens

All design values are CSS custom properties in `assets/css/main.css` → Section 01:

```css
:root {
  --bg-dark:        #0E0E0E;
  --bg-cream:       #F4EFE6;
  --bg-card:        #FFFFFF;
  --accent-orange:  #E8860A;
  --accent-yellow:  #F5C842;
  --text-dark:      #1A1A1A;
  --text-muted:     #888888;
  --radius-card:    22px;
  --radius-pill:    100px;
  --section-pad:    clamp(56px, 9vw, 128px);
}
```

Change a value here → updates everywhere automatically.

---

## 📱 Responsive Breakpoints

| Breakpoint | Width     |
|------------|-----------|
| Mobile     | 0px+      |
| Tablet     | 640px+    |
| Desktop    | 1024px+   |
| Wide       | 1280px+   |

---

## ⚡ Performance Highlights

- All images converted to **WebP** (avg. 99.5% size reduction)
- Hero images use `loading="eager"` + `fetchpriority="high"`
- All other images use `loading="lazy"`
- Scroll animations via `IntersectionObserver` (no scroll listeners)
- All scroll/touch listeners use `{ passive: true }`
- `will-change: transform` applied only during animation and released after
- `prefers-reduced-motion` disables all transitions for accessibility
- Google Fonts loaded with `preconnect` + `font-display: swap`
- No `backdrop-filter` on mobile
- Min tap target: 48×48px on all interactive elements

---

## 🏗️ Sections Overview

| # | Section ID          | Background   | Purpose                        |
|---|---------------------|--------------|--------------------------------|
| - | `#main-nav`         | Transparent→Dark | Fixed sticky navigation    |
| 1 | `#section-hero`     | Dark         | Full-viewport brand intro      |
| 2 | `#section-about`    | Cream        | Brand story & fragrance info   |
| 3 | `#section-products` | Dark         | 3-product horizontal showcase  |
| 4 | `#section-offer`    | Cream        | Seasonal 15% offer card        |
| 5 | `#section-newsletter` | Dark       | Email subscription form        |
| 6 | `#section-footer`   | Cream        | Links, address, collab CTA     |

---

*Built with care for Razzaq Luxe. © 2025 All rights reserved.*
