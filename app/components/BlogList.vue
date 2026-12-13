<script setup>
import { blogPage } from '~/utils/posts';

const props = defineProps({ number: { type: Number, required: true } });
const list = blogPage(props.number);
if (!list) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true });
useHead({
  title: 'The Roast Log Journal | Brasswick Roasting Co. blog',
  meta: [
    { name: 'description', content: 'Notes from the roastery: what we pay farms, how to read a roast curve, when to open a bag, how to brew it, Mabel the 1962 drum roaster, and Tuesday packing.' },
  ],
});
</script>

<template>
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">The journal</p>
      <h1>Notes from the bench, written between batches.</h1>
      <p class="lead">What we paid, how we roasted it, and what we learned behind other people's espresso machines. A new entry every six weeks or so, on a Monday, after Mabel cools down.</p>
    </div>
  </section>

  <section class="section section--flush" aria-label="Latest posts">
    <div class="wrap">
      <div class="post-grid">
        <template v-for="entry in list.posts" :key="entry.url">
          <article class="post-card">
            <img class="post-card__img" :src="entry.cover" :alt="entry.alt" width="1200" height="720" loading="lazy">
            <div class="post-card__body">
              <p class="post-card__tag">Journal</p>
              <h2><a :href="entry.url">{{ entry.title }}</a></h2>
              <p>{{ entry.description }}</p>
              <p class="post-meta"><span>Brasswick</span><span>{{ entry.date }}</span></p>
            </div>
          </article>
        </template>
      </div>

      <nav class="pagination" aria-label="Blog pages">
        <template v-if="list.prev"><a class="pagination__step" :href="list.prev"><span aria-hidden="true">&larr;</span> Newer</a></template>
        <template v-if="list.next"><a class="pagination__step pagination__step--older" :href="list.next">Older <span aria-hidden="true">&rarr;</span></a></template>
      </nav>
    </div>
  </section>

  <section class="cta" aria-labelledby="cta-title">
    <div class="wrap cta__inner">
      <h2 id="cta-title">Taste what we write about.</h2>
      <p>Every coffee in the journal is on the bench this month. Your first bag ships Tuesday.</p>
      <div class="actions">
        <a class="btn btn--light btn--lg" href="/shop/">Shop the bench</a>
        <a class="btn btn--outline-light btn--lg" href="/contact/">Write to us</a>
      </div>
    </div>
  </section>
</main>
</template>
