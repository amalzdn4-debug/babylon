# Babylon Ristorante — Milano

Static bilingual (IT/EN) restaurant website. No backend, no build step, no
database — just HTML, CSS, and JS, ready for GitHub Pages.

## What's inside
```
index.html        Homepage
menu.html          Full menu
css/style.css      All styling
js/main.js         Language toggle, nav, mobile menu, scroll reveal
images/            Real photography (background-cleaned) + your logo
README.md          This file
```

## Every image is a real photo of Babylon
Nothing on this site is AI-generated. The dish photos were background-removed
(the real food, lifted off the original kitchen/table backgrounds) and placed
on a clean studio backdrop, so the presentation matches what actually leaves
your kitchen. The hero background is your real dining-room wall panel, faded
and paired with your real logo. The chef photo is really Mufeed.

## Setting this up as a brand-new GitHub repository

1. Go to [github.com/new](https://github.com/new).
2. Name it something like `babylon-milano` (avoid a leading dash this time —
   it makes the live URL look odd). Set it to **Public**. Don't add a
   README, .gitignore, or license — leave it empty.
3. Click **Create repository**.
4. On the new repo's page, click **uploading an existing file** (in the blue
   "Quick setup" box).
5. Drag in `index.html`, `menu.html`, `README.md`, and the `css`, `js`, and
   `images` folders all at once. If folders don't carry their structure over
   when dragged, upload each folder separately, one at a time.
6. Scroll down, leave "Commit directly to the main branch" selected, click
   **Commit changes**.
7. Go to **Settings → Pages**. Under "Build and deployment," set Source to
   "Deploy from a branch," Branch to `main`, folder to `/ (root)`, then Save.
8. Wait 1–2 minutes, refresh the Pages settings screen, and your live URL
   will appear at the top: `https://yourusername.github.io/babylon-milano/`.

Your old repo (`-babylon-restaurant`) can stay as-is or be deleted later —
they don't interfere with each other.

## Buying a cheap domain and connecting it
1. Register a `.it` or `.com` domain through a low-cost registrar —
   Namecheap, Porkbun, or Register.it (Italian registrar) are reasonable,
   typically €8–15/year for `.it`.
2. In the domain's DNS settings, add:
   - An **A record** for the root domain pointing to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A **CNAME record** for `www` pointing to `yourusername.github.io`
3. In the GitHub repo: **Settings → Pages → Custom domain**, enter the
   domain, save, then check "Enforce HTTPS" once it's available (can take a
   few hours after DNS propagates).

## Notes
- Menu stays text-only by design — no per-dish photos in the menu list,
  per your instruction. Photos live on the homepage instead.
- Vegetarian (outline leaf) and vegan (filled leaf) icons are on the menu,
  with a legend near the top.
- Instagram links to `instagram.com/ristorantebabylon` throughout.
