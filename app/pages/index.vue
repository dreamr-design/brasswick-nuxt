<script setup>
definePageMeta({ slug: 'index' });
useHead({
  title: 'Brasswick Roasting Co. | Specialty coffee roasted in Tacoma',
  meta: [
    { name: 'description', content: 'A small specialty coffee roaster in Tacoma, Washington. Four direct-trade coffees and two subscription boxes, roasted every Monday and shipped on Tuesday.' },
  ],
});
</script>

<template>
<main id="main">
  <section class="hero">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="kicker">Specialty roaster, Tacoma, Washington</p>
        <h1>Roasted Monday. <em>Brewing</em> Saturday.</h1>
        <p class="lead">Brasswick is a small roaster in an old brass foundry on the Tacoma tideflats. We buy green coffee directly from twelve farms, roast it light and on purpose, and ship it to homes and cafés the next morning.</p>
        <div class="actions">
          <a class="btn btn--primary btn--lg" href="/shop/">Shop the four coffees</a>
          <a class="btn btn--ghost btn--lg" href="/shop/#boxes">Start a subscription</a>
        </div>
        <dl class="facts">
          <div><dt>Roast day</dt><dd>Monday, 6 AM</dd></div>
          <div><dt>By the bag</dt><dd>From $18</dd></div>
          <div><dt>By the box</dt><dd>From $16 a bag</dd></div>
        </dl>
      </div>

      <figure class="hero__art">
        <img class="hero__bag hero__bag--back" src="/assets/img/products/hambela-wamena.svg" alt="" width="480" height="600">
        <img class="hero__bag hero__bag--front" src="/assets/img/products/kiambu-aa.svg" alt="A kraft bag of Kiambu AA, its sky blue label drawn with Mount Kenya, green terraces and a string of blackcurrants, in front of a lilac bag of Hambela Wamena" width="480" height="600">
        <div class="stamp" aria-hidden="true">
          <svg viewBox="0 0 120 120"><defs><path id="stamp-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><text><textPath href="#stamp-ring">ROASTED IN TACOMA / BATCH 0412 / </textPath></text></svg>
          <span>21<small>Sep</small></span>
        </div>
      </figure>
    </div>
  </section>

  <section class="section" aria-labelledby="bench-title">
    <div class="wrap">
      <div class="section-head section-head--row">
        <div>
          <p class="kicker">On the bench this month</p>
          <h2 id="bench-title">Four coffees, roasted to taste like where they grew.</h2>
          <p>Three single origins that rotate with the harvest calendar, and one house espresso we never take off the bench. Buy one bag, or let a box bring you a different pair each time.</p>
        </div>
        <a class="btn btn--ghost" href="/shop/">See the whole bench</a>
      </div>
      <ul class="lineup">
        <li class="coffee coffee--sky">
          <div class="coffee__shelf"><img src="/assets/img/products/kiambu-aa.svg" alt="" width="480" height="600" loading="lazy"></div>
          <p class="coffee__origin">Kenya / Washed / SL28, SL34</p>
          <h3><a href="/product/">Kiambu AA</a></h3>
          <p class="coffee__notes">Blackcurrant <span aria-hidden="true">/</span> hibiscus <span aria-hidden="true">/</span> demerara</p>
          <p class="coffee__price">$21 <span>340 g</span></p>
          <div class="meter" style="--pos: 18%"><span class="meter__label">Roast: light</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
        </li>
        <li class="coffee coffee--lilac">
          <div class="coffee__shelf"><img src="/assets/img/products/hambela-wamena.svg" alt="" width="480" height="600" loading="lazy"></div>
          <p class="coffee__origin">Ethiopia / Natural / Heirloom</p>
          <h3><a href="/product/">Hambela Wamena</a></h3>
          <p class="coffee__notes">Blueberry <span aria-hidden="true">/</span> jasmine <span aria-hidden="true">/</span> cacao nib</p>
          <p class="coffee__price">$22 <span>340 g</span></p>
          <div class="meter" style="--pos: 22%"><span class="meter__label">Roast: light</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
        </li>
        <li class="coffee coffee--coral">
          <div class="coffee__shelf"><img src="/assets/img/products/finca-la-loma.svg" alt="" width="480" height="600" loading="lazy"></div>
          <p class="coffee__origin">Colombia / Honey / Pink Bourbon</p>
          <h3><a href="/product/">Finca La Loma</a></h3>
          <p class="coffee__notes">Red apple <span aria-hidden="true">/</span> panela <span aria-hidden="true">/</span> rose</p>
          <p class="coffee__price">$20 <span>340 g</span></p>
          <div class="meter" style="--pos: 32%"><span class="meter__label">Roast: light to medium</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
        </li>
        <li class="coffee coffee--sun">
          <div class="coffee__shelf"><img src="/assets/img/products/foundry-blend.svg" alt="" width="480" height="600" loading="lazy"></div>
          <p class="coffee__origin">Brazil, Colombia / House espresso</p>
          <h3><a href="/product/">Foundry Blend</a></h3>
          <p class="coffee__notes">Milk chocolate <span aria-hidden="true">/</span> hazelnut <span aria-hidden="true">/</span> orange peel</p>
          <p class="coffee__price">$18 <span>340 g</span></p>
          <div class="meter" style="--pos: 56%"><span class="meter__label">Roast: medium</span><span class="meter__bar" aria-hidden="true"><i></i></span></div>
        </li>
      </ul>
    </div>
  </section>

  <section class="section section--kraft" aria-labelledby="how-title">
    <div class="wrap">
      <div class="section-head">
        <p class="kicker">How a subscription works</p>
        <h2 id="how-title">Timed so the bag opens at its best.</h2>
      </div>
      <ol class="steps">
        <li><span class="steps__time">Sun, 11:59 PM</span><h3>Choose, skip, or swap</h3><p>Pick your coffees and grind in your account. Change anything until Sunday night, no emails needed.</p></li>
        <li><span class="steps__time">Mon, 6:00 AM</span><h3>We roast your batch</h3><p>Nadia and the crew roast in twelve-kilo batches and cup every single one before it is bagged.</p></li>
        <li><span class="steps__time">Tue, 2:00 PM</span><h3>It ships, rested and sealed</h3><p>Bags leave on Tuesday with a one-way valve, so they keep resting on the truck instead of going stale.</p></li>
      </ol>
      <figure class="window">
        <figcaption><strong>The freshness window.</strong> Light roasts taste best between day 5 and day 21 off roast. Your bag lands around day 3.</figcaption>
        <div class="window__track" aria-hidden="true">
          <span class="window__zone window__zone--rest">Resting</span>
          <span class="window__zone window__zone--peak">Peak flavor</span>
          <span class="window__zone window__zone--good">Still good</span>
          <span class="window__pin">Arrives</span>
        </div>
        <div class="window__scale" aria-hidden="true"><span>Day 0</span><span>7</span><span>14</span><span>21</span><span>28</span></div>
      </figure>
    </div>
  </section>

  <section class="section section--roast" id="roast-log" aria-labelledby="log-title">
    <div class="wrap">
      <div class="log-head">
        <div>
          <p class="kicker">The roast log</p>
          <h2 id="log-title">Every batch gets a log. <span class="accent">You get a copy.</span></h2>
        </div>
        <p>The batch number on your label opens the curve your coffee was roasted on: charge temperature, the second first crack started, and what we paid the farm for it.</p>
      </div>
      <figure class="log">
        <div class="log__bar">
          <span>Batch 0412</span><span>Kiambu AA</span><span>12.0 kg in / 10.3 kg out</span><span>Mon 21 Sep, 6:14 AM</span>
        </div>
        <svg class="log__chart" viewBox="0 0 1160 280" role="img" aria-labelledby="log-chart-title">
          <title id="log-chart-title">Roast curve for batch 0412: bean temperature falls to 92 degrees at 1:32, then climbs steadily to 205 degrees at drop, 10:24, while the rate of rise slows from 30 to 4 degrees a minute.</title>
          <g class="log__grid">
            <line x1="40" y1="57.5" x2="1120" y2="57.5"/><line x1="40" y1="112.5" x2="1120" y2="112.5"/><line x1="40" y1="167.5" x2="1120" y2="167.5"/><line x1="40" y1="222.5" x2="1120" y2="222.5"/>
          </g>
          <g class="log__axis">
            <text x="1124" y="61">200°</text><text x="1124" y="116">160°</text><text x="1124" y="171">120°</text><text x="1124" y="226">80°</text>
            <text x="40" y="272">0:00</text><text x="243.6" y="272">2:00</text><text x="447.3" y="272">4:00</text><text x="650.9" y="272">6:00</text><text x="854.5" y="272">8:00</text><text x="1058.2" y="272">10:00</text>
          </g>
          <rect class="log__dev" x="907.2" y="20" width="191.7" height="230"/>
          <text class="log__devlabel" x="915" y="36">Development 1:53</text>
          <path class="log__ror" pathLength="1" d="M213 88L233 95L254 103L274 109L294 116L315 122L335 128L356 134L376 139L396 145L417 150L437 154L457 159L478 163L498 167L518 171L539 175L559 178L580 182L600 185L620 188L641 191L661 194L681 196L702 199L722 201L742 203L763 206L783 208L804 210L824 212L844 213L865 215L885 217L905 218L926 220L946 221L966 223L987 224L1007 225L1028 226L1048 227L1068 228L1088 229L1099 230"/>
          <path class="log__bt" pathLength="1" d="M40 57.5L50 78L60 97L71 114L81 130L91 144L101 156L111 167L122 177L132 185L142 192L152 197L162 201L172 204L183 205L193 206L203 203L213 199L223 195L234 191L244 187L254 184L264 180L274 176L284 173L295 170L305 166L315 163L325 160L335 157L346 154L356 151L366 148L376 145L386 142L396 140L407 137L417 135L427 132L437 130L447 127L458 125L468 123L478 121L488 119L498 116L508 114L519 112L529 110L539 108L549 107L559 105L570 103L580 101L590 100L600 98L610 96L620 95L631 93L641 92L651 90L661 89L671 87L681 86L692 85L702 83L712 82L722 81L732 80L743 79L753 77L763 76L773 75L783 74L794 73L804 72L814 71L824 70L834 69L844 68L855 67L865 66L875 66L885 65L895 64L906 63L916 62L926 62L936 61L946 60L956 59L967 59L977 58L987 57L997 57L1007 56L1018 55L1028 55L1038 54L1048 54L1058 53L1068 53L1079 52L1089 52L1099 51"/>
          <g class="log__marks">
            <circle cx="196.1" cy="206" r="9"/><text x="196.1" y="210">1</text>
            <circle cx="452.4" cy="126.2" r="9"/><text x="452.4" y="130">2</text>
            <circle cx="907.2" cy="62.9" r="9"/><text x="907.2" y="67">3</text>
            <circle cx="1098.9" cy="51" r="9"/><text x="1098.9" y="55">4</text>
          </g>
        </svg>
        <figcaption class="log__legend">
          <ol>
            <li><b>Turning point</b><span>1:32 / 92°C</span></li>
            <li><b>Yellowing</b><span>4:03 / 150°C</span></li>
            <li><b>First crack</b><span>8:31 / 196°C</span></li>
            <li><b>Drop</b><span>10:24 / 205°C</span></li>
          </ol>
          <p class="log__key"><span class="key key--bt">Bean temperature</span><span class="key key--ror">Rate of rise</span></p>
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="section" id="wholesale" aria-labelledby="wholesale-title">
    <div class="wrap split">
      <div class="split__copy">
        <p class="kicker">Wholesale</p>
        <h2 id="wholesale-title">Your espresso, dialed in by the people who roasted it.</h2>
        <p>Sixty-four cafés, bakeries, and offices pour Brasswick. Every account gets the same thing: a roaster who knows your grinder by name.</p>
        <ul class="ticks">
          <li>Weekly delivery around Puget Sound, next-day freight everywhere else</li>
          <li>Barista training at your bar, on your machine, with your milk</li>
          <li>Loaner grinders and a technician on call within 48 hours</li>
          <li>Your menu cupped with you before it goes on the board</li>
        </ul>
        <p class="split__small">Accounts start at 5 kg a week, priced by the kilo, with no contract. The first step is a tasting at your bar.</p>
        <a class="btn btn--primary" href="/contact/">Book a tasting with Owen</a>
      </div>
      <figure class="cupform">
        <div class="cupform__head"><span>Cupping form</span><span>Low Water Café / 14 Aug</span></div>
        <p class="cupform__coffee">Foundry Blend, espresso</p>
        <table>
          <caption class="sr-only">Cupping scores for Foundry Blend</caption>
          <tbody>
            <tr><th scope="row">Fragrance</th><td><span class="score" style="--s: .825"></span></td><td>8.25</td></tr>
            <tr><th scope="row">Flavor</th><td><span class="score" style="--s: .85"></span></td><td>8.50</td></tr>
            <tr><th scope="row">Aftertaste</th><td><span class="score" style="--s: .8"></span></td><td>8.00</td></tr>
            <tr><th scope="row">Acidity</th><td><span class="score" style="--s: .85"></span></td><td>8.50</td></tr>
            <tr><th scope="row">Body</th><td><span class="score" style="--s: .8"></span></td><td>8.00</td></tr>
            <tr><th scope="row">Balance</th><td><span class="score" style="--s: .825"></span></td><td>8.25</td></tr>
            <tr><th scope="row">Sweetness, clean cup, uniformity</th><td><span class="score" style="--s: 1"></span></td><td>30.00</td></tr>
            <tr><th scope="row">Overall</th><td><span class="score" style="--s: .825"></span></td><td>8.25</td></tr>
          </tbody>
          <tfoot><tr><th scope="row">Total</th><td></td><td>87.75</td></tr></tfoot>
        </table>
        <p class="cupform__note">"More orange peel at 1:2.2. Pull it at 28 seconds." <span>OT</span></p>
      </figure>
    </div>
  </section>

  <section class="section section--rule" aria-labelledby="proof-title">
    <div class="wrap">
      <div class="section-head section-head--row">
        <div>
          <p class="kicker">From the people drinking it</p>
          <h2 id="proof-title">4.9 out of 5, across 2,140 subscriber reviews.</h2>
        </div>
      </div>
      <div class="quotes">
        <blockquote class="quote quote--sky">
          <p>I have had the Pair for two years and never once run out, which says more about their Tuesday packing than about my planning.</p>
          <footer><span class="avatar" aria-hidden="true">MD</span><span><b>Marisol Duarte</b> Pair subscriber, Spokane</span></footer>
        </blockquote>
        <blockquote class="quote quote--sun">
          <p>They came to our bar on a Tuesday, pulled forty shots with my staff, and taped a recipe card to the grinder. Our espresso has never been this consistent.</p>
          <footer><span class="avatar" aria-hidden="true">DA</span><span><b>Dev Aranda</b> Owner, Low Water Café, Olympia</span></footer>
        </blockquote>
        <blockquote class="quote quote--lilac">
          <p>The label tells me the day it was roasted and the farm that grew it. The coffee tells me the rest.</p>
          <footer><span class="avatar" aria-hidden="true">HK</span><span><b>Hannah Kowalczyk</b> Bench subscriber, Brooklyn</span></footer>
        </blockquote>
      </div>
      <div class="poured">
        <p class="poured__title">Poured at</p>
        <ul>
          <li>Low Water Café</li><li>Tidewater Bakery</li><li>Northsound Books</li><li>Cedar and Salt</li><li>Harbor Line Hotel</li><li>Parlor Nine</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="cta" aria-labelledby="cta-title">
    <div class="wrap cta__inner">
      <h2 id="cta-title">Your first bag ships Tuesday.</h2>
      <p>Order by Sunday midnight and it goes into the drum on Monday, rests overnight, and is bagged in time for Tuesday's truck. One bag is plenty to start with.</p>
      <div class="actions">
        <a class="btn btn--light btn--lg" href="/shop/">Pick a coffee</a>
        <a class="btn btn--outline-light btn--lg" href="/shop/#boxes">Start a subscription</a>
      </div>
    </div>
  </section>
</main>
</template>
