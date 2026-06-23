# Swach Farm — Website

A fast, responsive, SEO-friendly single-page website for **Swach Farm** (NSRV Foods India Pvt. Ltd.) — pure, farm-fresh dairy in Hyderabad.

There is **no shopping cart**. Customers order by tapping **Call**, **WhatsApp**, or by sending the **enquiry form** — exactly as requested.

---

## 📁 What's inside

```
swach/
├── index.html            ← the whole website (one page, section anchors)
├── site.webmanifest      ← PWA / "Add to Home Screen" metadata
├── robots.txt            ← search-engine crawl rules
├── sitemap.xml           ← sitemap for Google Search Console
├── README.md             ← this file
└── assets/
    ├── css/styles.css    ← all styling (mobile-first, responsive)
    ├── js/main.js        ← menu, animations, form handling
    └── images/           ← your real logos + product photos
```

---

## 🚀 How to preview it

Just **double-click `index.html`** — it opens in any browser. No build step, no server needed.

(Optional) To run a tiny local server:
```bash
# from inside the swach/ folder
python -m http.server 8000
# then open http://localhost:8000
```

---

## ✉️ Make the enquiry form deliver to your email (2 minutes)

Out of the box the form **already works** — it opens WhatsApp with the message pre-filled, so you never miss an enquiry.

To also receive enquiries by **email** at `info@swachfarm.com`:

1. Go to **https://formspree.io** → sign up (free) → create a new form using `info@swachfarm.com`.
2. Copy the form endpoint it gives you (looks like `https://formspree.io/f/abcdwxyz`).
3. Open `assets/js/main.js`, find this line near the top:
   ```js
   var FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id";
   ```
   …and replace it with your real endpoint. Save. Done.

If the email service is ever unreachable, the form automatically falls back to WhatsApp, so submissions are never lost.

---

## 📞 Phone / WhatsApp number

Everything points to **+91 89788 08540**. To change it, search-and-replace these in `index.html` (and `main.js`):

- `tel:+918978808540`  → calls
- `wa.me/918978808540` → WhatsApp links
- `WHATSAPP_NUMBER = "918978808540"` in `assets/js/main.js`

---

## 🖼️ Updating photos

All images live in `assets/images/`. Replace a file with one of the same name to swap it everywhere, **or** add new photos (from your site or the **@swach_farm** Instagram) and update the `src="…"` paths in `index.html`.

> Note: Instagram photos can't be hot-linked reliably. To use Instagram shots, download them and drop the files into `assets/images/`, then point the gallery `<img>` tags at them.

---

## 🔍 SEO checklist (already done)

- ✅ Optimized `<title>`, meta description & keywords
- ✅ Open Graph + Twitter cards (nice link previews)
- ✅ JSON-LD structured data: **LocalBusiness** + **FAQ** (rich results in Google)
- ✅ Semantic HTML, image `alt` text, accessible nav & skip link
- ✅ `robots.txt` + `sitemap.xml`
- ✅ Mobile-friendly, fast (no heavy frameworks), lazy-loaded images

**After you go live:** submit the site to
[Google Search Console](https://search.google.com/search-console) and add the
`sitemap.xml` URL so Google indexes it quickly. Update the `https://www.swachfarm.com/`
URLs in `sitemap.xml`/`robots.txt` if your domain differs.

---

## 🌐 Publishing

Upload the whole `swach/` folder to any static host:

- **Your current hosting** — replace the existing files with these.
- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the folder, instant HTTPS, free.
- **GitHub Pages** — push the folder to a repo and enable Pages.

That's it — no database, no server-side code required.
