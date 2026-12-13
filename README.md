<p align="center"><!-- theme:hero --><img src=".github/assets/hero.gif" width="100%" alt="Scrolling through the Brasswick Roasting Co. home page"><!-- /theme:hero --></p>

<!-- theme:title --><h1 align="center">Brasswick</h1><!-- /theme:title -->

<p align="center"><!-- theme:tagline -->A specialty coffee roaster: four coffees by the bag, two subscription boxes and a wholesale bench for cafés<!-- /theme:tagline --></p>

<!-- theme:badges -->
<p align="center">
  <a href="https://dreamr-design.github.io/dreamr-web/themes/coffee-roaster/preview"><img src="https://img.shields.io/badge/demo-live-b0233f" alt="demo: live"></a>
  <a href="https://github.com/dreamr-design/coffee-roaster-nuxt"><img src="https://img.shields.io/badge/format-Nuxt-b0233f" alt="format: Nuxt"></a>
  <img src="https://img.shields.io/badge/version-1.0.0-b0233f" alt="version: 1.0.0">
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/license-free-b0233f" alt="license: free"></a>
  <a href="https://dreamr-design.github.io/dreamr-web"><img src="https://img.shields.io/badge/more%20themes-Dreamr-b0233f" alt="more themes: Dreamr"></a>
</p>
<!-- /theme:badges -->

Brasswick Roasting Co., a fictional eleven-person specialty coffee roaster in an old brass foundry on the Tacoma tideflats. Its shop sells four coffees by the bag (Kiambu AA, Hambela Wamena, Finca La Loma and the Foundry Blend) and two subscription boxes (the Pair and the Bench), every one roasted on Monday on a 1962 drum named Mabel and shipped on Tuesday, whole bean or ground to order. Every bag is drawn by hand with its own label.

Live demo: https://dreamr-design.github.io/dreamr-web/themes/coffee-roaster/preview

Source repo: https://github.com/dreamr-design/coffee-roaster-nuxt

<!-- theme:callout -->

> [!NOTE]
> This theme is free to use on any site, personal or commercial. The "Free theme by Dreamr" credit in the footer stays; to remove it, get a [credit-removal license](https://dreamr-design.github.io/dreamr-web/license).

<!-- /theme:callout -->

## Quick start

Install the dependencies, then start a live-reloading preview at http://localhost:3000:

```
npm install
npm run dev
```

Write the finished static site to `dist/`:

```
npm run build
```

Every service setting lives in `app/app.config.ts`, with the site title and description, which no page shows until your own markup reads them. Pages are `app/pages/<route>.vue`, each setting its title and description in its `useHead` call; the shared header and footer are `app/layouts/default.vue`, and the head every page shares (the fonts, `assets/css/styles.css`, `assets/js/main.js`) is `app.head` in `nuxt.config.ts`. Styles, scripts and images sit in `public/assets/`. Links are plain `<a href>`, so every page loads in full and `main.js` runs on each one; text that shows a literal `{{` carries `v-pre`, so Vue prints it as written. Blog posts are `posts/*.html`, each opening with its front matter; `app/utils/posts.js` reads them newest first, `app/components/BlogList.vue` lists them 6 to a page at `/blog/` and `/blog/page/<n>/`, and `app/pages/blog/[slug].vue` shows one.

To deploy, connect the repo to Netlify: the included `netlify.toml` runs that same build and publishes `dist`. Any static host works the same way.

## Contents

- [Pages](#pages)
- [Settings](#settings)
- [Built-in services](#built-in-services)
- [Design DNA](#design-dna)
- [Fonts](#fonts)
- [License](#license)

## Pages

- `/` Brasswick Roasting Co.
- `/shop/` Shop coffee and subscriptions
- `/product/` Kiambu AA, light roast Kenyan coffee
- `/cart/` Your bag
- `/about/` About the roastery
- `/contact/` Contact
- `/blog/` The Roast Log Journal

The pages show the email address support@dreamr.design: replace it with your own.

## Settings

- `chatsy_agent_id`: Chatsy agent id. Create a free AI chat agent at https://chatsy.ai, paste its id here, and a chat button appears on every page. Leave empty for no chat button.
- `slapform_form_id`: Slapform form id. Create a free form at https://slapform.com and paste its id here; every form on the site then delivers to your inbox with spam protection.

## Built-in services

### AI chat with Chatsy

Set `chatsy_agent_id` and a chat button in the theme's accent color appears on every page. Create an agent free at [chatsy.ai](https://chatsy.ai): it answers visitors from your own knowledge base.

### Working forms with Slapform

Set `slapform_form_id` and every form on the site (contact) delivers to your inbox. Create a form free at [slapform.com](https://slapform.com); no server needed. A form's `data-slapform-success` attribute sets its thank-you text.

## Design DNA

[DESIGN.md](DESIGN.md) describes the palette, type, spacing and signature moves so a designer or an AI assistant can extend the site in the same voice.

## Fonts

Google Fonts: Martian Mono, Outfit, Syne.

## License

The `free` license: use it on any site and keep the footer credit. See `LICENSE.md`.

---

A free theme by [Dreamr](https://dreamr-design.github.io/dreamr-web). More themes: https://dreamr-design.github.io/dreamr-web
