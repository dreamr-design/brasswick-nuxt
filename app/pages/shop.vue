<script setup>
definePageMeta({ slug: 'shop' });
useHead({
  title: 'Shop coffee and subscriptions | Brasswick Roasting Co.',
  meta: [
    { name: 'description', content: 'Four coffees from light to medium roast, $18 to $22 a bag, and two subscription boxes from $16 a bag, shipped free. Whole bean or ground to order in Tacoma.' },
  ],
});
</script>

<template>
<main id="main">
  <section class="page-hero">
    <div class="wrap shop-hero">
      <div>
        <p class="kicker">The shop / Batch week 39</p>
        <h1>Four coffees, two boxes, one very old roaster.</h1>
        <p class="lead">Everything here comes off Mabel on Monday. Pick a coffee by where it grew or how dark it went, tell us the grind, and it is on Tuesday's truck.</p>
      </div>
      <dl class="cutoff">
        <div><dt>Order by</dt><dd>Sunday, 11:59 PM</dd></div>
        <div><dt>We roast</dt><dd>Monday, 6 AM</dd></div>
        <div><dt>It ships</dt><dd>Tuesday, 2 PM</dd></div>
      </dl>
    </div>
  </section>

  <section class="section section--flush" aria-labelledby="coffees-title">
    <div class="wrap">
      <div class="scale-head">
        <h2 id="coffees-title">By the bag, light to medium</h2>
        <p class="scale-head__note">340 g, whole bean or ground to order</p>
      </div>
      <ul class="labels">
        <li>
          <article class="label label--sky" data-product="kiambu-aa">
            <p class="label__strip"><span>Kenya</span><span>Lot 22</span></p>
            <img class="label__bag" src="/assets/img/products/kiambu-aa.svg" alt="Kraft bag of Kiambu AA with a sky blue label: Mount Kenya, green terraces and a string of blackcurrants" width="480" height="600">
            <div class="label__body">
              <h3 class="label__name"><a href="/product/">Kiambu AA</a></h3>
              <p class="label__price">$21</p>
              <p class="label__desc">Kenya, washed, roasted light. Blackcurrant up front, hibiscus in the middle and demerara sugar at the end. Best as a slow pour-over.</p>
              <dl class="label__data">
                <div><dt>Variety</dt><dd>SL28, SL34</dd></div>
                <div><dt>Grown at</dt><dd>1,750 m</dd></div>
                <div><dt>Cupped</dt><dd>88.25</dd></div>
              </dl>
              <div class="meter" style="--pos: 18%"><span class="meter__label">Roast: light</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
            </div>
          </article>
        </li>
        <li>
          <article class="label label--lilac" data-product="hambela-wamena">
            <p class="label__strip"><span>Ethiopia</span><span>Lot 24</span></p>
            <img class="label__bag" src="/assets/img/products/hambela-wamena.svg" alt="Kraft bag of Hambela Wamena with a lilac label: three blueberries and two jasmine flowers" width="480" height="600">
            <div class="label__body">
              <h3 class="label__name"><a href="/product/">Hambela Wamena</a></h3>
              <p class="label__price">$22</p>
              <p class="label__desc">Ethiopia, natural, roasted light. Blueberry jam, jasmine and a little cacao nib. The highest score we have given a Hambela, and the one to pour over ice.</p>
              <dl class="label__data">
                <div><dt>Variety</dt><dd>Heirloom</dd></div>
                <div><dt>Grown at</dt><dd>2,100 m</dd></div>
                <div><dt>Cupped</dt><dd>89.75</dd></div>
              </dl>
              <div class="meter" style="--pos: 22%"><span class="meter__label">Roast: light</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
            </div>
          </article>
        </li>
        <li>
          <article class="label label--coral" data-product="finca-la-loma">
            <p class="label__strip"><span>Colombia</span><span>Lot 19</span></p>
            <img class="label__bag" src="/assets/img/products/finca-la-loma.svg" alt="Kraft bag of Finca La Loma with a coral label: a white farmhouse on a hill of red and gold terraces" width="480" height="600">
            <div class="label__body">
              <h3 class="label__name"><a href="/product/">Finca La Loma</a></h3>
              <p class="label__price">$20</p>
              <p class="label__desc">Colombia, honey process, light to medium. Red apple, panela and a little rose, round enough for a French press and a splash of milk.</p>
              <dl class="label__data">
                <div><dt>Variety</dt><dd>Pink Bourbon</dd></div>
                <div><dt>Grown at</dt><dd>1,820 m</dd></div>
                <div><dt>Cupped</dt><dd>87.50</dd></div>
              </dl>
              <div class="meter" style="--pos: 32%"><span class="meter__label">Roast: light to medium</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
            </div>
          </article>
        </li>
        <li>
          <article class="label label--sun" data-product="foundry-blend">
            <p class="label__strip"><span>Brazil + Colombia</span><span>House</span></p>
            <img class="label__bag" src="/assets/img/products/foundry-blend.svg" alt="Kraft bag of Foundry Blend with a yellow label: a ringing brass bell from the old foundry" width="480" height="600">
            <div class="label__body">
              <h3 class="label__name"><a href="/product/">Foundry Blend</a></h3>
              <p class="label__price">$18</p>
              <p class="label__desc">Brazil and Colombia, medium roast, our house espresso. Milk chocolate, hazelnut and orange peel, and it holds its own in a cortado.</p>
              <dl class="label__data">
                <div><dt>Variety</dt><dd>Catuai, Caturra</dd></div>
                <div><dt>Grown at</dt><dd>1,200 m</dd></div>
                <div><dt>Cupped</dt><dd>87.75</dd></div>
              </dl>
              <div class="meter" style="--pos: 56%"><span class="meter__label">Roast: medium</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>

  <section class="section section--roast" id="boxes" aria-labelledby="boxes-title">
    <div class="wrap">
      <div class="log-head">
        <div>
          <p class="kicker">By the box</p>
          <h2 id="boxes-title">Never run out. <span class="accent">Never settle on just one.</span></h2>
        </div>
        <p>A box every week, every two weeks or every four, shipped free. Skip, swap or pause until Sunday night, and there is no phone call to cancel.</p>
      </div>
      <ul class="boxes">
        <li>
          <article class="box box--mint" data-product="the-pair">
            <img class="box__art" src="/assets/img/products/the-pair.svg" alt="An open shipping box marked The Pair, with a bag of Kiambu AA and a bag of Foundry Blend standing in it" width="480" height="600" loading="lazy">
            <div class="box__body">
              <p class="box__tag">Two bags / $17 each</p>
              <h3 class="box__name"><a href="/product/">The Pair</a></h3>
              <p>Our subscription for a two-cup kitchen: two different coffees from the bench in every box, $17 a bag, shipped free. Skip, swap or pause any week.</p>
              <ul class="ticks">
                <li>A tasting card and the roast log with each bag</li>
                <li>10% off any extra bag</li>
              </ul>
              <p class="box__price">$34 <span>a box</span></p>
            </div>
          </article>
        </li>
        <li>
          <article class="box box--crema" data-product="the-bench">
            <img class="box__art" src="/assets/img/products/the-bench.svg" alt="A wooden bench marked The Bench, with three bags of coffee on top and three cupping bowls on the shelf below" width="480" height="600" loading="lazy">
            <div class="box__body">
              <p class="box__tag">Three bags / $16 each</p>
              <h3 class="box__name"><a href="/product/">The Bench</a></h3>
              <p>The whole lineup by subscription: all three single origins in every box, $16 a bag, shipped free, with a micro-lot every quarter that never reaches the shop.</p>
              <ul class="ticks">
                <li>A seat at our quarterly online cupping</li>
                <li>15% off any extra bag</li>
              </ul>
              <p class="box__price">$48 <span>a box</span></p>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>

  <section class="section" id="brew" aria-labelledby="brew-title">
    <div class="wrap">
      <div class="section-head">
        <p class="kicker">Not sure which?</p>
        <h2 id="brew-title">Start with what is on your counter.</h2>
        <p>Priya keeps this list taped to the tasting bar. It is right about nine times out of ten.</p>
      </div>
      <ol class="counter">
        <li><img src="/assets/img/brew/pour-over.svg" alt="A red kettle pouring into a glass dripper on a scale" width="400" height="400" loading="lazy"><h3>A pour-over</h3><p><b>Kiambu AA, medium grind.</b> Long and slow keeps the blackcurrant in front.</p></li>
        <li><img src="/assets/img/brew/french-press.svg" alt="A French press with a cherry red handle" width="400" height="400" loading="lazy"><h3>A French press</h3><p><b>Finca La Loma, coarse grind.</b> The honey process gives you body without the mud.</p></li>
        <li><img src="/assets/img/brew/espresso.svg" alt="A brass portafilter pulling a double shot into a cup on a scale" width="400" height="400" loading="lazy"><h3>An espresso machine</h3><p><b>Foundry Blend, fine grind.</b> Run it longer than you think, about 1 to 2.2.</p></li>
        <li><img src="/assets/img/brew/hand-mill.svg" alt="A cherry red hand mill with beans in the hopper" width="400" height="400" loading="lazy"><h3>Your own grinder</h3><p><b>Hambela Wamena, whole bean.</b> The jasmine goes first, so grind it right before the water.</p></li>
      </ol>
    </div>
  </section>

  <section class="section section--kraft" id="faq" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <div>
        <p class="kicker">Questions</p>
        <h2 id="faq-title">The fine print, in plain words.</h2>
        <p>Still wondering? <a href="/contact/">Write to Ruth</a> and she will answer the same day, roast days included.</p>
      </div>
      <div class="faq">
        <details open>
          <summary>When is my coffee roasted?</summary>
          <p>Every Monday from 6 AM. Anything ordered or changed by Sunday at midnight Pacific is roasted that Monday and ships on Tuesday afternoon.</p>
        </details>
        <details>
          <summary>What does shipping cost?</summary>
          <p>Nothing on an order with a subscription box in it, or on any order over $45. Below that it is a flat $6 to all fifty states. Canada is $9.</p>
        </details>
        <details>
          <summary>Whole bean or ground?</summary>
          <p>Whole bean unless you say otherwise. We grind coarse, medium or fine on the packing line, minutes before the bag is sealed, and it costs nothing extra.</p>
        </details>
        <details>
          <summary>Can I skip, swap or pause a box?</summary>
          <p>Yes, from your account, up to Sunday midnight before a roast day. There are no fees, no minimum number of boxes, and no phone call to cancel.</p>
        </details>
        <details>
          <summary>Can I give a box as a gift?</summary>
          <p>Yes. The Pair comes prepaid for three, six or twelve boxes, starting at $102. We send a printed card with the first one, and a gift never renews on its own.</p>
        </details>
        <details>
          <summary>What if I do not like it?</summary>
          <p>Tell Ruth. She will put a different coffee on the next truck and ask what was wrong with the first one, because Priya will want to know.</p>
        </details>
      </div>
    </div>
  </section>
</main>
</template>
