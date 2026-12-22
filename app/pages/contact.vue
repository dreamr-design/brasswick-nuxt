<script setup>
definePageMeta({ slug: 'contact' });
useHead({
  title: 'Contact | Brasswick Roasting Co., Tacoma coffee roaster',
  meta: [
    { name: 'description', content: 'Write to Brasswick about an order, a subscription box, a wholesale tasting for your café or a gift, or find the Saturday tasting bar at 1620 Foundry Row.' },
  ],
});
const site = useAppConfig();
</script>

<template>
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Contact</p>
      <h1>Write to the roastery. Ruth answers the same day.</h1>
      <p class="lead">A question about an order or a box, a tasting for your café, a gift for someone who drinks it black: send it here. The form lands in the same inbox as our email, and somebody who roasts, packs, or buys the coffee reads it.</p>
    </div>
  </section>

  <section class="section section--flush" aria-labelledby="write-title">
    <div class="wrap split split--top">
      <form class="cupform contact-form" aria-labelledby="write-title" data-slapform-success="Got it. Your note is on the bench, and Ruth will write back today, even if it is a roast day." :action="site.slapform_form_id ? `https://api.slapform.com/${site.slapform_form_id}` : null" method="POST" data-slapform>
<input class="slap-honey" type="text" name="slap_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="cupform__head"><span>Order of business</span><span>Brasswick / 1620 Foundry Row</span></div>
        <h2 class="cupform__coffee" id="write-title">Leave a note on the bench</h2>
        <div class="field">
          <label for="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" autocomplete="name" required>
        </div>
        <div class="field">
          <label for="contact-email">Your email</label>
          <input id="contact-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com">
        </div>
        <div class="field">
          <label for="contact-message">Your message</label>
          <textarea id="contact-message" name="message" rows="6" required placeholder="We pull about 300 shots a day on a two-group machine. What would you put in the hopper?"></textarea>
        </div>
        <button class="btn btn--primary btn--lg" type="submit">Send the note</button>
        <p class="contact-form__status" role="status"></p>
      </form>

      <div class="split__copy">
        <p class="kicker">The tasting bar</p>
        <h2>Or come down to the foundry on a Saturday.</h2>
        <p>The front bay of the roastery opens every Saturday from 9 AM to 2 PM. Nadia pours whatever came off Mabel on Monday, and you can buy any bag on the bench to take home.</p>
        <dl class="visit">
          <div><dt>Address</dt><dd>1620 Foundry Row, Tacoma, WA 98421. The brass door at the end of the loading dock.</dd></div>
          <div><dt>Tasting bar</dt><dd>Saturdays, 9 AM to 2 PM</dd></div>
          <div><dt>Phone</dt><dd>(253) 555-0162, weekdays 8 to 4</dd></div>
          <div><dt>Email</dt><dd><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></dd></div>
        </dl>
      </div>
    </div>
  </section>

  <section class="section section--kraft" aria-labelledby="desks-title">
    <div class="wrap">
      <div class="section-head">
        <p class="kicker">Who reads what</p>
        <h2 id="desks-title">Every note goes to the person who can fix it.</h2>
        <p>Say what it is about in the first line and Ruth will pass it to the right bench before lunch.</p>
      </div>
      <ul class="team">
        <li class="member"><span class="avatar avatar--mint" aria-hidden="true">RE</span><h3>Ruth Ellingboe</h3><p class="member__role">Orders, boxes and gifts</p><p>Skips, swaps, the wrong grind, a bag that went to the old address, a gift card that needs a new name on it.</p><p class="member__drinks">Answers: the same day.</p></li>
        <li class="member"><span class="avatar avatar--sun" aria-hidden="true">OT</span><h3>Owen Tran</h3><p class="member__role">Wholesale and training</p><p>Tastings at your bar, sample boxes for cafés outside Puget Sound, grinder trouble at any hour.</p><p class="member__drinks">Answers: within one business day.</p></li>
        <li class="member"><span class="avatar" aria-hidden="true">TM</span><h3>Teo Marchetti</h3><p class="member__role">Green buying</p><p>Farmers, importers, and anyone curious about a price on a roast log. Expect a slower reply in harvest season.</p><p class="member__drinks">Answers: within a week.</p></li>
      </ul>
    </div>
  </section>

  <section class="cta" aria-labelledby="cta-title">
    <div class="wrap cta__inner">
      <h2 id="cta-title">Rather just taste it?</h2>
      <p>Four coffees are on the bench this month, from $18 a bag. Order by Sunday night and yours is on Tuesday's truck.</p>
      <div class="actions">
        <a class="btn btn--light btn--lg" href="/shop/">Shop the bench</a>
        <a class="btn btn--outline-light btn--lg" href="/blog/">Read the journal</a>
      </div>
    </div>
  </section>
</main>
</template>
