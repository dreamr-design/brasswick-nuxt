# Brasswick Roasting Co.: design DNA

Brasswick Roasting Co., a fictional eleven-person specialty coffee roaster in an old brass foundry on the Tacoma tideflats. Its shop sells four coffees by the bag (Kiambu AA, Hambela Wamena, Finca La Loma and the Foundry Blend) and two subscription boxes (the Pair and the Bench), every one roasted on Monday on a 1962 drum named Mabel and shipped on Tuesday, whole bean or ground to order. Every bag is drawn by hand with its own label.

This file is for whoever extends the site next, a person or an AI assistant. Read it before adding a page or a section, then match the voice below instead of inventing a new one.

## Identity

- Business: Brasswick Roasting Co.
- Niche: A specialty coffee roaster: four coffees by the bag, two subscription boxes and a wholesale bench for cafés
- Art direction: third-wave specialty coffee packaging, after the kraft pouches and hand-colored bag labels of roasters like Sey and Onyx, crossed with the roaster's own paperwork: roast-log curves, cupping forms, lot sheets and packing slips set in mono.
- Signature move: the grind picker. Pick a grind size and the sticker on the bag, the recipe strip and the whole brew guide rewrite themselves for it. The drawn bags and the roast log curve stand beside it (Signature moves below).
- Voice: real copy, specific numbers, no filler. Named people say the opinions: Nadia roasts, Teo buys, Priya cups, Owen visits cafés, Ruth packs. Never lorem ipsum, never a sale.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--filter` | `#f7f2e8` | Page background, unbleached filter paper |
| `--paper` | `#fffcf6` | Cards, cupping form, lot sheet, packing slip, the brew guide band |
| `--kraft` | `#dcc59e` | Kraft-bag bands (how it works, FAQ, values, the route to the door), the parcel, the drawn bags |
| `--kraft-2` / `--kraft-3` | `#c9ad80` / `#b8986a` | The shaded side of a bag, dashed rules on light grounds (never text) |
| `--line` | `#e2d5bf` | Hairlines and card borders |
| `--roast` | `#22170f` | Text, drawing ink, roast-log band, the boxes band, the recipe strip, footer |
| `--roast-2` | `#33241a` | Roast-log card, tin ties |
| `--line-dark` | `#4a372a` | Rules and chart grid on roast |
| `--ink-2` | `#5a4636` | Secondary text on light grounds (5.3:1 even on kraft) |
| `--on-dark` / `--steam` | `#f6efe4` / `#b8a898` | Text and secondary text on roast |
| `--cherry` | `#b0233f` | Coffee cherry: primary buttons, label strips, accent words, stamps, checks, closing band, the focus ring on light grounds (never text on kraft) |
| `--cherry-deep` | `#8c1a31` | Button hover, status lines, crimp on the closing band |
| `--cherry-glow` | `#ff9bb0` | Rate-of-rise line on roast |
| `--crema` | `#eaa94d` | Bean-temperature line, numbers, recipe values, the Bench card, the focus ring on roast and cherry |
| `--sky` / `--lilac` / `--coral` / `--sun` / `--mint` | `#a8d3ea` / `#cbb6ef` / `#f5a488` / `#f3c53f` / `#a6dbb5` | One color per product: Kiambu, Hambela, La Loma, Foundry, the Pair. Always with roast text and a roast focus ring |
| `--bean` | `#a86a38` | Step numbers, beans in the drawings |
| `--roast-scale` | `#d9a766` to `#3a2216` | Roast-level meter gradient |

Accent (primary buttons, the chat button): `#b0233f`.

## Type

Syne (700, wide and a little eccentric, like a modern bag label) for headlines, prices, coffee names, and the wordmark, paired with Outfit for body copy and UI. Syne 800 is kept for the wordmark, the sticker and one big number at a time. Martian Mono carries the roaster's log voice: kickers, lot data, times, origins, and the announcement bar. Fluid `clamp()` scale on `:root`, `--step--2` to `--step-5`.

The lettering inside the product drawings is drawn, not typed: capitals as single strokes on a 20-unit height, so an SVG in an `<img>` never falls back to a system font.

Families loaded: Martian Mono, Outfit, Syne.

## Scale and spacing

- `--step--2`: `clamp(0.68rem, 0.66rem + 0.1vw, 0.74rem)`
- `--step--1`: `clamp(0.84rem, 0.8rem + 0.15vw, 0.92rem)`
- `--step-0`: `clamp(1rem, 0.96rem + 0.2vw, 1.1rem)`
- `--step-1`: `clamp(1.18rem, 1.08rem + 0.5vw, 1.45rem)`
- `--step-2`: `clamp(1.4rem, 1.2rem + 1vw, 2rem)`
- `--step-3`: `clamp(1.75rem, 1.35rem + 2vw, 2.9rem)`
- `--step-4`: `clamp(1.9rem, 1.45rem + 2.2vw, 3.3rem)`
- `--step-5`: `clamp(2.3rem, 1.5rem + 3.6vw, 4.6rem)`
- `--radius`: `14px`
- `--radius-sm`: `6px`

## Signature moves

1. **The grind picker**: the product page's size picker is a row of four grinds, each drawn as its own grounds, from two whole beans to dust. A pick rewrites the "Packed as" sticker on the bag, the dark recipe strip (dose, water, time) and the full brew guide below, with its own drawing, timed steps and a note signed by whoever brews it that way.
2. **The drawn bags**: kraft pouches with a crimped top, a tin tie and a valve, and a label that is a picture of the coffee: blackcurrants in front of Mount Kenya, blueberries and jasmine, the farmhouse on its hill, the foundry's bell. The shop unfolds each label into a card in the same color, cherry strip on top, lot data below.
3. **The roast log**: a real roast curve drawn in inline SVG on the dark band (bean temperature in crema, rate of rise dashed in pink, development time shaded, four numbered milestones), which draws itself in when scrolled into view. The page promises each bag's batch number opens its curve.
4. **Coffee data as design**: a roast-level meter on every coffee, a freshness-window bar (resting, peak, still good, with an "arrives" pin at day 3), a ruled cupping form with score bars that sells wholesale, and a lot sheet that ends on what the farm was paid.
5. **The parcel**: the cart is Ruth's packing list beside a taped kraft parcel, whose shipping label carries the total and the checkout button, above the route from Sunday night to Friday. The header counts the bag on a small pouch. The about page adds a line drawing of Mabel, the drum roaster.

## Imagery

No photographs. Everything is drawn in one hand: `#22170f` ink with round joins, flat fills from the palette, one darker fill for the shaded side, no gradients.

- `assets/img/products/`: one drawing per product, 480 by 600, ink at 5 (4 inside a label). A new coffee takes the same bag and gets its own label picture, label color, drawn name and a bean at its roast level.
- `assets/img/brew/`: the hand mill, the French press, the pour-over and the espresso shot, one per grind, on a square with no ground of their own.
- `assets/img/blog/`: one cover per journal entry, 1200 by 720, on a flat ground.
- The brand mark is a coffee bean in a ring, inline in the header and the footer and as `assets/img/favicon.svg`.

## Page anatomy

Each page is one `<main>` of sections, in this order:

- **index**: `.hero`, `.section` (the `.lineup`), `.section--kraft` (how a subscription works), `.section--roast#roast-log`, `.section#wholesale`, `.section--rule` (reviews), `.cta`
- **shop**: `.page-hero` (with the `.cutoff` times), `.section` (the `.labels`, one `.label` per coffee), `.section--roast#boxes` (one `.box` per subscription), `.section#brew` (the `.counter`: pick by how you brew), `.section--kraft#faq`
- **product**: `.crumbs`, `.lot` (the bag, the grind picker, the recipe strip, add to bag), `.section--paper#brew` (the four `.guide`s), `.section--kraft` (where it grew, the `.sheet`), `.upsell` (the Pair)
- **cart**: `.page-hero--short`, `.section` (the `.slip` and the `.parcel`), `.section--kraft` (the `.route`)
- **about**: `.page-hero`, `.section`, `.numbers`, `.section`, `.section`, `.section`, `.cta`
- **contact**: `.page-hero`, `.section` (the contact form as a ruled `.cupform`, the tasting bar), `.section--kraft` (who reads what), `.cta`
- **blog**: `.page-hero`, `.section` (the `.post-grid` of `.post-card`s, then `.pagination`), `.cta`
- **blog-post**: one `<article class="post">`: the `.post-hero` with `.post-meta`, the `.post-lead` image, the `.post-body` prose, the `.post-back` link

Shared across pages: the header (skip link, top bar, logo, nav, the `.pouch` bag link with its count) and the footer (logo, link columns, copyright, the theme credit). The nav folds into the menu button at 1080px and below; the pouch stays in the bar.

## The shop

The products live in `theme.json` under `products` (id, name, price, image, description, sizes), the coffees from light to medium, then the boxes. The shop page carries one card per product, in that order, each with `data-product`, and every card links to the one product page, the shape every product shares.

- A coffee's sizes are its grind sizes: every bag is 340 g at one price, whatever the grind. A box's sizes are how often it comes.
- A subscription is a product, never a pricing plan: the Pair is $17 a bag, the Bench $16, a single bag $18 to $22.
- The bag count, the cart lines and the total are static markup for the demo (three items, $73). `main.js` counts an added bag on the pouch, says how it will be packed, and answers the checkout button with a status line, since a static cart has no payment step of its own.
- `[data-grind]` marks every part that belongs to one grind; `main.js` shows the picked one. Without JavaScript all four brew guides show.
- No store page uses a `<form>`: Slapform wires every form on the site.

## Motion

Keyframes: `spin` (the stamp on the home page). The roast curve draws itself once, and a bag leans when its card is hovered. Every animation and transition stops under `prefers-reduced-motion: reduce`.

## Rules

- One `h1` per page, headings in order, every image with meaningful `alt`, or an empty one when the text beside it says the same.
- Text contrast at least 4.5:1 on every ground, focus rings at least 3:1: set `--focus` on any new ground.
- No horizontal scroll from 360px to 1440px wide.
- No em dashes anywhere. Use a comma, a colon, parentheses or a new sentence.
- Behavior lives in `assets/js/main.js`, never inline in HTML or SVG.
- New sections reuse the existing tokens and class patterns before adding any.

## References

- [Onyx Coffee Lab](https://onyxcoffeelab.com/): tasting notes set in a single line with separators, and storytelling blocks for subscriptions and wholesale.
- [Sey Coffee](https://www.seycoffee.com/): bag art as the brand, one hand-painted color per coffee.
- [Counter Culture Coffee](https://www.counterculturecoffee.com/): subscription cards that lead with bag count and savings, and wholesale as its own path.

Nothing was copied: all markup, art and copy are original. No photos are used.
