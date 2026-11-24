# Putting the ARS TRADERS website online

This guide uses **Cloudflare Pages** — free, fast in India, and it accepts the website as a
simple folder upload. No server, database or monthly fee is needed.

You only need to do steps 1–3 once. After that, updating the site is step 4.

> Cloudflare sometimes renames menu items. If a button below looks slightly different,
> look for the closest match — the steps stay the same.

---

## 1. Build the website (on this computer)

1. Open **VS Code** → **Terminal → New Terminal**.
2. Type these two lines, pressing **Enter** after each:
   ```powershell
   cd C:\ARS\Website
   npm run build
   ```
3. Wait for the line **"✓ Prerendered 45 pages"**.
   The finished website is now in the folder **`C:\ARS\Website\dist`**.

If you see **"Build check failed"**, do not upload — the build stopped itself to prevent a broken site.

## 2. Create a free Cloudflare account

1. Go to **https://dash.cloudflare.com/sign-up**
2. Sign up with the business email (**arstraders@gmail.com**) and verify the email.

## 3. Upload the website (first time)

1. In the Cloudflare dashboard, open **Workers & Pages** (left menu).
2. Click **Create** → choose the **Pages** tab → **Upload assets** (also called "Direct Upload").
3. **Project name:** `ars-traders`
   Your website address will be **https://ars-traders.pages.dev**
   (if that name is taken, Cloudflare suggests another — note it down).
4. **Drag the whole `dist` folder** (`C:\ARS\Website\dist`) into the upload box.
5. Click **Deploy site**. After about a minute the site is live.

Cloudflare automatically uses the security settings (`_headers`) and the "page not found"
page (`404.html`) that are already inside the `dist` folder.

### Check the live site
Open the address on your **phone and computer** and check:
- [ ] Home, Products, a product page, About and Contact all open
- [ ] Search on the Products page (try "13mm") works
- [ ] **WhatsApp** buttons open WhatsApp with the message filled in
- [ ] **Call** links dial **+91 94456 83806** on a phone
- [ ] A wrong address (e.g. `/test`) shows the "This page doesn't exist" page
- [ ] If possible, also try **Safari on an iPhone** and **Firefox** (not tested on this computer)

## 4. Updating the website later

Whenever products, photos or details change:
1. Repeat **step 1** (`npm run build`).
2. In Cloudflare: **Workers & Pages → ars-traders → Create deployment** (or "Upload")
   → drag the new `dist` folder → **Save and deploy**.

Old versions are kept in Cloudflare; you can roll back from the **Deployments** list.

---

## Recommended right after the first upload

### Turn on the sitemap and link previews (5 minutes)
Search engines and WhatsApp/Facebook previews need the site's full address.

1. In `C:\ARS\Website`, create a file named **`.env.production`** containing one line
   (use your real Cloudflare address):
   ```
   VITE_SITE_URL=https://ars-traders.pages.dev
   ```
2. Rebuild and re-upload (step 4).

This creates `sitemap.xml` and makes shared links show the ARS TRADERS preview image.

### Tell Google about the site (optional, free)
1. Go to **https://search.google.com/search-console** and add the site address.
2. Submit the sitemap: `https://ars-traders.pages.dev/sitemap.xml`

## Later: your own domain name (e.g. arstraders.in)

1. Buy the domain from any registrar (GoDaddy, Hostinger, BigRock, etc.).
2. In Cloudflare: **Workers & Pages → ars-traders → Custom domains → Set up a custom domain**,
   and follow the instructions (Cloudflare shows the exact DNS record to add at your registrar).
3. Change `.env.production` to the new address, e.g. `VITE_SITE_URL=https://www.arstraders.in`,
   then rebuild and re-upload.

## Still to complete on the website itself
See the "Before going live — checklist" in `README.md`:
- Real **address** (replaces the "Example address" label) and the **Google Maps** embed link
- Answers to the catalogue questions in `product catalouge/catalogue-review.md`
- Your own **product photos** as they become available
