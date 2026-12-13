<script setup>
import { blogEntry } from '~/utils/posts';

definePageMeta({ slug: 'blog-post' });
const entry = blogEntry(useRoute().params.slug);
if (!entry) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true });
useHead({
  title: entry.title,
  meta: [
    { name: 'description', content: entry.description },
  ],
});
</script>

<template>
<main id="main">
  <article class="post">
    <header class="page-hero post-hero">
      <div class="wrap post-wrap">
        <p class="kicker">The journal</p>
        <h1>{{ entry.title }}</h1>
        <p class="lead">{{ entry.description }}</p>
        <p class="post-meta"><span>Brasswick Roasting Co.</span><span>{{ entry.date }}</span></p>
      </div>
    </header>

    <div class="wrap post-wrap">
      <img class="post-lead" :src="entry.cover" :alt="entry.alt" width="1200" height="720">

      <div class="post-body" v-html="entry.content"></div>

      <p class="post-back"><a href="/blog/"><span aria-hidden="true">&larr;</span> Back to the journal</a></p>
    </div>
  </article>
</main>
</template>
