<script setup>
const site = useAppConfig();
const route = useRoute();
useHead({
  script: [
    site.chatsy_agent_id && { src: 'https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js', 'data-agent-id': site.chatsy_agent_id, 'data-button-background-color': '#b0233f', 'data-button-text-color': '#FFFFFF', tagPosition: 'bodyClose' },
    site.slapform_form_id && { src: 'https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js', defer: true, tagPosition: 'bodyClose' },
  ].filter(Boolean),
});
</script>

<template>
<div>
<a class="skip" href="#main">Skip to content</a>
<p class="announce"><span>Roasted Monday, shipped Tuesday</span><span class="announce__sep" aria-hidden="true">/</span><span>Free shipping on every subscription</span></p>

<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="brand" href="/" aria-label="Brasswick Roasting Co., home">
      <svg class="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="2.5"/><g transform="rotate(-35 20 20)"><ellipse cx="20" cy="20" rx="8" ry="11.5" fill="currentColor"/><path class="brand__crease" d="M20 8.8c-3.2 4-3.2 7.2 0 11.2s3.2 7.2 0 11.2" fill="none" stroke-width="2" stroke-linecap="round"/></g></svg>
      <span class="brand__word">Brasswick<small>Roasting Co.</small></span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="nav-toggle__bars" aria-hidden="true"></span><span class="nav-toggle__label">Menu</span></button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul>
        <li><a href="/shop/" :aria-current="route.meta.slug === 'shop' ? 'page' : null">Shop</a></li>
        <li><a href="/shop/#boxes">Subscriptions</a></li>
        <li><a href="/#wholesale">Wholesale</a></li>
        <li><a href="/about/" :aria-current="route.meta.slug === 'about' ? 'page' : null">About</a></li>
        <li><a href="/blog/" :aria-current="route.meta.slug === 'blog' ? 'page' : null">Blog</a></li>
        <li><a href="/contact/" :aria-current="route.meta.slug === 'contact' ? 'page' : null">Contact</a></li>
      </ul>
    </nav>
    <a class="pouch" href="/cart/" :aria-current="route.meta.slug === 'cart' ? 'page' : null">
      <span class="pouch__word">Your bag</span>
      <span class="pouch__art">
        <svg viewBox="0 0 36 44" aria-hidden="true"><path class="pouch__kraft" d="M6 9h24l2 33H4z"/><path class="pouch__kraft" d="M4 2h28l-1 8H5z"/><path class="pouch__tie" d="M1 5h34"/></svg>
        <span class="pouch__count" data-bag-count>3</span>
      </span>
      <span class="sr-only">items</span>
    </a>
  </div>
</header>
<slot />
<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div class="site-footer__about">
      <a class="brand brand--footer" href="/" aria-label="Brasswick Roasting Co., home">
        <svg class="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="2.5"/><g transform="rotate(-35 20 20)"><ellipse cx="20" cy="20" rx="8" ry="11.5" fill="currentColor"/><path class="brand__crease" d="M20 8.8c-3.2 4-3.2 7.2 0 11.2s3.2 7.2 0 11.2" fill="none" stroke-width="2" stroke-linecap="round"/></g></svg>
        <span class="brand__word">Brasswick<small>Roasting Co.</small></span>
      </a>
      <p>Direct-trade specialty coffee, roasted every Monday on a 1962 drum roaster named Mabel, in an old brass foundry on the Tacoma tideflats.</p>
    </div>
    <div>
      <h2 class="site-footer__title">Coffee</h2>
      <ul><li><a href="/shop/">The four coffees</a></li><li><a href="/shop/#boxes">Subscription boxes</a></li><li><a href="/shop/#brew">Pick by how you brew</a></li><li><a href="/shop/#faq">Shipping and gifts</a></li><li><a href="/#roast-log">Roast logs</a></li></ul>
    </div>
    <div>
      <h2 class="site-footer__title">Company</h2>
      <ul><li><a href="/about/">Our story</a></li><li><a href="/about/#team">The crew</a></li><li><a href="/#wholesale">Wholesale</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li></ul>
    </div>
    <div>
      <h2 class="site-footer__title">Tasting bar</h2>
      <p>1620 Foundry Row<br>Tacoma, WA 98421<br>Saturdays, 9 AM to 2 PM</p>
    </div>
  </div>
  <div class="wrap site-footer__base">
    <p>&copy; {{ new Date().getFullYear() }} Brasswick Roasting Co. All rights reserved.</p>
    <p>Roasted in Tacoma. Shipped to all fifty states.</p>
  </div>
  <p class="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
</footer>



</div>
</template>
