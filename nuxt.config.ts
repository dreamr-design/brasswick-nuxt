// The head every page shares: the theme's fonts, then assets/css/styles.css and assets/js/main.js from public/
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/assets/img/favicon.svg', type: 'image/svg+xml' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
        { href: 'https://fonts.googleapis.com/css2?family=Martian+Mono:wght@400;500&family=Outfit:wght@400;500;600&family=Syne:wght@600;700;800&display=swap', rel: 'stylesheet' },
        { rel: 'stylesheet', href: '/assets/css/styles.css' },
      ],
      script: [
        { src: '/assets/js/main.js', defer: true },
      ],
    },
  },
  // The theme's markup keeps its own spacing, so inline text reads as in the plain HTML release
  vue: { compilerOptions: { whitespace: 'preserve' } },
  // Every page from these routes, and every page they link, is written as an HTML file
  nitro: { prerender: { crawlLinks: true, routes: ['/', '/shop/', '/product/', '/cart/', '/about/', '/contact/', '/blog/'] } },
});
