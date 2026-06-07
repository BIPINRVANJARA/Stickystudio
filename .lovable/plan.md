
# Sticky Studio — Website Design Brief

A glassmorphism site that feels like the inside of a designer's sketchbook: frosted glass panels floating over a living, colorful sticker collage. Hand-crafted, opinionated, a little chaotic — the opposite of a templated Shopify store.

## Design language

**Mood.** Indie-zine meets Apple visionOS. Frosted glass panels (`backdrop-filter: blur(28px) saturate(180%)`), 1.5px inner highlight on every card (`inset 0 1px 0 rgba(255,255,255,.4)`), subtle multi-layer shadows. Glass always sits on something visually rich — never on flat color — so the blur actually reads.

**Background.** A slowly-drifting collage layer of real product stickers (Starry Night, F1 cars, anime, Arctic Monkeys, code stickers, "main character energy") at ~35% opacity behind a tinted noise gradient (peach → lilac → mint → buttercream). On scroll, the collage parallaxes at 0.4x while glass panels move at 1x. A grain overlay (SVG turbulence, 4% opacity) kills the digital sheen.

**Color.** Warm off-white base `#FBF7F0`, ink `#15140F`, four accent inks pulled from the sticker world: tomato `#FF5A3C`, electric lilac `#B49CFF`, sticker-mint `#9EE7C7`, highlighter-yellow `#FFE45C`. Glass tints are 8–14% white with a hint of whichever accent the section owns.

**Type.** Display: **Editorial New** or **Migra** (sharp ink-trap serif) for big headlines — "Boring things deserve better." set huge, tight tracking, mixed case. UI/body: **Inter Tight**. Accent: **JetBrains Mono** for prices, SKUs, "ORDER #88643" receipts, hand-tag captions. One handwritten marker font (**Caveat** or custom) used sparingly for margin annotations like "← my favorite", arrows, "new!".

**Detail vocabulary.** Halftone dots, tape strips (washi-tape PNGs with soft drop shadows pinning glass cards to the page), perforated sticker edges, barcode strips, dotted cut-lines, receipt paper textures, postage-stamp serrations. These are the texture of the brand — used as section dividers and accents, not decoration.

## Pages & flow

### 1. Home

- **Nav (sticky glass bar).** Logo lockup left ("Sticky Studio" set in the serif with a small ● between words), links center (Shop · Posters · Custom · Lookbook · About), cart icon right with item count badge. Bar is a 56px floating glass pill with 1px border, 12px from top.
- **Hero.** Full-bleed sticker-collage backdrop. Centered glass slab (max-width 980px, 32px radius) containing:
  - Eyebrow: "EST. SOMEWHERE BETWEEN 2 AM AND A COFFEE REFILL"
  - Headline: *"Boring things deserve better."* — serif, 8xl, with one word ("better") hand-circled in tomato marker SVG.
  - Sub: one line about stickers + wall posters, customizable.
  - Two CTAs: solid ink button "Shop stickers" + ghost glass button "Customize yours →"
  - Bottom strip inside the slab: live ticker of real product names scrolling slowly ("Starry Night · AM Tracklist · Verstappen 33 · Gojo · Peaky Blinders · ...").
- **Floating peripherals.** 3–4 actual sticker PNGs tilted at random angles around the slab (Pikachu, Starry Night stamp, an F1 car, Arctic Monkeys AM), each with a soft drop shadow and a thin washi tape strip "holding" it down. Subtle mouse-parallax (max 12px).

### 2. Category rail ("What we make")

Three glass cards in a broken grid (not a tidy 3-up): **Stickers**, **Wall Posters**, **Custom**. Each card is a different size and rotation (±2°), each has a hero image bleeding past the glass edge, and a price-from tag in mono. Hover: card lifts 6px, glass saturation bumps, tape strip wiggles.

### 3. Shop grid

- Left rail: filter pills inside a tall glass column — Categories (Anime, F1, Football, Code, Music, Movies, Quotes, Travel, Y2K), Pack size, Price.
- Grid: masonry, 4 columns desktop / 2 mobile. Each product is a sticker rendered on a glass card with a perforated die-cut edge. Hover flips the card 180° on Y to show name, price, "Add to cart" — like flipping a sticker over. No fade-in-on-scroll spam; cards just *exist*.
- Sort dropdown styled as a receipt printout.

### 4. Product page

- Two-column: left = large sticker render on a draggable "peel" interaction (cursor lifts a corner of the sticker, revealing adhesive grid underneath). Right = glass info panel with title in serif, price in mono, size selector (3"/4"/6") as glass chip toggles, quantity stepper, "Add to cart" CTA.
- Below: "Looks good with" — 4 related stickers laid out like they're stuck on a laptop lid (rotated, overlapping slightly).
- Material spec block styled as a vintage product label: "Vinyl · Matte laminate · Waterproof · Dishwasher safe · Made in India".
- Reviews shown as polaroid photos pinned with tape — actual customer photos of stickers on laptops, water bottles, helmets.

### 5. Custom order

The page that does the heavy lifting for the brand. Split-screen:
- Left: a glass "order form" — name, what you want made (textarea), reference uploads (drag-drop zone shows uploaded thumbnails as tilted polaroids stacking up), quantity, deadline, contact (Instagram handle or email). Submit button reads "Send it →".
- Right: a moodboard wall showing 8–10 past custom jobs as a collage with handwritten captions ("for @arjun's RX100", "wedding favors, 200 pcs", "laptop set for a dev team").

### 6. Lookbook / "In the wild"

Magazine-style scroll. Full-bleed photography of stickers placed in real life — laptops, guitar cases, scooters, fridges, helmets. Each spread has one big image and a small glass caption block with the sticker name and a link to buy. Scroll snap between spreads. This is the page that sells the vibe.

### 7. About

Long-form, one column, set in the serif at a generous size. Founder story written like a journal entry (not a corporate "Our Mission"). Interspersed with sticker samples taped into the margin. Section at the bottom: "Things we believe" — 5 short bullets in marker font.

### 8. Footer

Glass slab spanning full width, dark-tinted. Three columns: links / contact (Instagram, email, WhatsApp) / a tiny embedded "subscribe to get 10% off your first order" form styled as a receipt printout. Bottom strip: barcode + "@sticky.studio.co" repeating like the watermarks on the source PDF.

## Interaction details that kill the AI-look

- **No** generic fade-in-on-scroll on every element. Only the hero slab and lookbook spreads animate in.
- **No** "Trusted by" logo strip. No three-column feature grid with Lucide icons. No "Get started for free" — the CTA is "Shop stickers", because that's literally what the store does.
- Cursor is a small custom dot that becomes a sticker-peel icon over product cards.
- Page transitions: a sticker-cut-line draws across the screen, then the new page slides up underneath like peeling backing paper. ~450ms, ease-out.
- Cart drawer slides in as a glass panel from the right; items inside look like sticker sheets stacked.
- Easter egg: konami code spawns a Nyan Cat sticker that flies across the screen once.

## Tech notes

- TanStack Start routes: `/` `/shop` `/shop/$slug` `/posters` `/custom` `/lookbook` `/about`. Each route owns its own `head()` metadata.
- Tokens in `src/styles.css` `@theme`: colors above, plus `--glass-bg`, `--glass-border`, `--glass-shadow`, `--blur-strong`, `--blur-soft`.
- Glass component: single `<GlassPanel>` with variants (slab, pill, card, chip) — built once, used everywhere.
- Sticker collage background is a fixed-position layer with CSS `will-change: transform`, parallaxed via `transform: translate3d` on scroll (no library).
- Real product imagery from the uploaded PDF will be extracted and placed in `src/assets/stickers/`; placeholder generation only for hero peripherals and lookbook lifestyle shots.
- No e-commerce backend in this pass — "Add to cart" hits a local cart store, "Send it" on the custom form is a static success screen. Lovable Cloud + checkout is a follow-up phase if you want it.

Want me to build this, or tweak the direction first (different type pairing, less chaotic / more refined, different accent palette)?
