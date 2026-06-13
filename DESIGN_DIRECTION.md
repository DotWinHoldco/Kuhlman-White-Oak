# White Oak Pet Memorials — Design Direction

A build-ready design spec for engineers and coding agents. Hand this whole file to Claude Code as the source of truth for any White Oak web/app surface. Values are exact. Do not invent colors, fonts, or spacing outside this document.

---

## 1. Brand essence

**Name:** White Oak Pet Memorials
**One line:** *Where memory takes root.*
**Promise:** A gentle place for goodbyes.

**Vibe:** Quiet reverence, made tangible. Heirloom craftsmanship in service of grief — warm, dignified, gentle. Closer to a handwritten condolence note than a sympathy e-card. Hushed, never somber; tender, never saccharine; reverent, never religious.

**Personality:** A calm, soft-spoken craftsperson who looks you in the eye, listens, and makes something lasting with their hands. Compassionate but composed.

| Is | Isn't |
|---|---|
| Heirloom, lasting | Disposable, trendy |
| Warm, personal | Corporate, clinical |
| Reverent, calm | Morbid, heavy |
| Crafted, tactile | Mass-produced |
| Comforting | Sentimental kitsch |

---

## 2. Voice & copy

- **Tone:** tender, plain, unhurried. Short sentences. Speak *with* the grieving, never *at* them.
- **POV:** "we" for White Oak (the caretaker), "you/your" for the family. Warm and human.
- **Casing:** Headlines in sentence case (or Cormorant small-caps feel via the serif). Eyebrows/labels in Cinzel, UPPERCASE-feel via wide tracking. The pet's name is the one truly personal, emotional moment — set it in Pinyon Script.
- **Signature lines (reuse verbatim):** "Where memory takes root." · "A gentle place for goodbyes." · "In loving memory." · "Forever in our hearts."
- **Don't:** sales pressure, urgency, "Get started today," euphemism overload, exclamation marks, emoji.

---

## 3. Color tokens

Dark sections (covers, hero, emotional moments) sit on warm charcoals; content sits on warm creams. Gold is an accent only — never body text, never gold-on-gold.

```css
:root {
  /* Ink / dark grounds (warm charcoals, not pure black) */
  --wo-ink:          #2E2E2E;  /* primary text on light; darkest ground */
  --wo-charcoal:     #393939;  /* cover ground */
  --wo-charcoal-2:   #484848;  /* raised dark ground / philosophy block */

  /* Gold family (accent only) */
  --wo-gold:         #B0894F;  /* primary gold — eyebrows, numerals, rules on light */
  --wo-gold-warm:    #C8A977;  /* gold on dark grounds (better contrast) */
  --wo-gold-soft:    #DCC39A;  /* selection, soft highlights */
  --wo-gold-pale:    #E7D8BC;  /* Pinyon grace notes on dark */

  /* Paper / cream grounds */
  --wo-paper:        #FBF8F1;  /* primary light section ground */
  --wo-paper-warm:   #F4EFE6;  /* warmer paper / doc body */
  --wo-card:         #FFFFFF;  /* cards, specimen wells */
  --wo-paper-alt:    #FBF9F4;  /* product-card interior ground */

  /* Lines & secondary text */
  --wo-border:       #ECE4D3;  /* hairline divider on cream */
  --wo-border-2:     #E2DAC8;  /* contents rule */
  --wo-text-2:       #5A5854;  /* secondary text on light */
  --wo-text-mute:    #9A9892;  /* muted labels on light */
  --wo-text-on-dark: #C7C5C0;  /* body text on dark grounds */
  --wo-text-on-dark-mute: #8E8C87;

  /* Metals for product/medallion renders */
  --wo-medallion-gold-lo: #936C36;
  --wo-medallion-gold-hi: #F4E2BD;
  --wo-medallion-char-lo: #2A2A27;
  --wo-medallion-char-hi: #84847F;
}
```

**Ratio per screen:** ~80% cream **or** charcoal ground · ~15% ink/cream type · ~5% gold. Gold is a spice.

**Selection:** `background:#DCC39A; color:#2E2E2E;`

**Gold halo (hero/dark only):** `radial-gradient(circle at 50% 40%, rgba(176,137,79,0.20) 0%, rgba(176,137,79,0.05) 36%, rgba(176,137,79,0) 60%)`

---

## 4. Type system

Load from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Cinzel:wght@400;500;600&family=Hanken+Grotesk:wght@300;400;500;600;700&family=Pinyon+Script&display=swap" rel="stylesheet">
```

```css
:root {
  --wo-font-display: 'Cormorant Garamond', serif;   /* headlines */
  --wo-font-label:   'Cinzel', serif;               /* eyebrows, section labels, numerals */
  --wo-font-body:    'Hanken Grotesk', sans-serif;  /* body, UI, buttons */
  --wo-font-script:  'Pinyon Script', cursive;      /* pet names, grace notes ONLY */
}
```

| Role | Font | Weight | Size | Tracking | Leading |
|---|---|---|---|---|---|
| Display H1 | Cormorant Garamond | 500 | `clamp(40px, 7vw, 76px)` | `-0.01em` | 1.08 |
| H2 | Cormorant Garamond | 600 | `clamp(32px, 5vw, 52px)` | `-0.01em` | 1.1 |
| H3 | Cormorant Garamond | 600 | 28px | `-0.01em` | 1.2 |
| Eyebrow / label | Cinzel | 500–600 | 11–14px | `0.18em`–`0.42em` | 1 |
| Section numeral (01, 02) | Cinzel | 500 | 14px | `0.18em` | 1 |
| Body | Hanken Grotesk | 400 | 16–18px | normal | 1.7–1.8 |
| Body small / caption | Hanken Grotesk | 400–500 | 12–14px | `0.18em` if a label | 1.6 |
| Grace note / pet name | Pinyon Script | 400 | 26–42px | normal | 1 |

**Rules:** Cormorant for everything large and emotional. Cinzel ONLY for short uppercase-tracked labels and numerals — never body, never long strings. Pinyon ONLY for a pet's name or a single grace line — never UI, never more than a few words. Eyebrows are gold (`--wo-gold` on cream, `--wo-gold-warm` on dark).

---

## 5. Spacing, radii, layout

```css
:root {
  /* 4px base scale */
  --wo-s-1: 4px; --wo-s-2: 8px;  --wo-s-3: 12px; --wo-s-4: 16px;
  --wo-s-5: 24px; --wo-s-6: 32px; --wo-s-7: 44px; --wo-s-8: 64px; --wo-s-9: 96px;

  --wo-r-sm: 6px; --wo-r-md: 10px; --wo-r-lg: 14px; --wo-r-xl: 18px; --wo-r-pill: 999px;
}
```

- **Section padding:** ~88–104px vertical desktop, 64px mobile. Be generous — whitespace is part of the comfort.
- **Container:** max ~1080–1200px. Reading width 560–640px.
- **Cards:** radius `--wo-r-lg` (14px) for content; product/specimen wells use `--wo-r-xl` (18px).
- **Hairline divider:** `1px solid var(--wo-border)` on cream; `1px solid rgba(176,137,79,0.45)` for a gold frame on dark.

**Section-header pattern (reuse everywhere):**
```
[Cinzel numeral · gold]  ——————(hairline, flex:1)——————  [Cinzel label · muted]
H2 (Cormorant)
short intro paragraph (Hanken, --wo-text-2)
```

---

## 6. Components

**Buttons**
- Primary: ink ground `--wo-ink`, cream label `--wo-paper`, radius `--wo-r-md`, Hanken 500. Hover: ground lightens slightly; no scale.
- Secondary: transparent, `1px solid var(--wo-border)`, ink label. Hover: border → `--wo-gold`.
- Never a gold-filled button with gold text. Gold fill is rare; if used, label is `--wo-ink`.

**Cards:** `--wo-card` or `--wo-paper-alt` ground, `1px solid var(--wo-border)`, radius 14–18px, padding 20–28px. Soft shadow only: `0 22px 40px -26px rgba(0,0,0,.5)`. Hover (interactive): border → gold, lift 1–2px.

**Decorative rule with leaf:** a centered row — `hairline · oak-leaf glyph (gold) · hairline` — used to separate hero blocks. Leaf asset: `brand/leaf-gold.svg`.

**Product / medallion renders:** light natural oak built from layered warm-gradient grain; brushed champagne-gold OR charcoal gunmetal medallion (engraved oak-and-companions mark). Two finishes are both canonical — gold (`--wo-gold` family) and charcoal (`--wo-medallion-char-*`). Contact shadows are soft radial ellipses, never hard drop shadows.

---

## 7. Motion

- Gentle and slow. Durations 200–400ms, easing `cubic-bezier(0.4, 0, 0.2, 1)`.
- Reveals: 8–12px fade-up. No bounce, no spring, no confetti.
- Always honor `prefers-reduced-motion`.

---

## 8. Imagery

Warm, soft-focus, low-key natural light. Pets at rest, hands, oak, candlelight. Avoid clinical white-box stock, cold blue tones, and literal "rainbow bridge" clichés. Apply a consistent warm grade.

---

## 9. Assets (in this project)

```
brand/full-cream.svg      — primary lockup (tree + family + wordmark), cream
brand/oak.svg / oak-cream.svg / oak-silver.svg — the oak-and-companions mark (no ring)
brand/leaf-gold.svg / leaf.svg — single oak-leaf glyph (divider accent)
brand/full-editable.svg   — CSS-recolorable lockup
```

The mark = an oak tree sheltering a dog and a cat. It ships without an enclosing ring, so any disc/medallion supplies its own rim. Never recolor outside the palette, never gradient the wordmark, never set the lockup on a low-contrast ground.

---

## 10. Hard don'ts

- No emoji. No exclamation-point urgency. No "Submit/Sign up/Get started today."
- No gold body text; no gold-on-gold; no gold on low-contrast grounds.
- No pure black (`#000`) — warm charcoals only. No pure-white page grounds for large areas — use warm creams.
- Cinzel never for body; Pinyon never for UI or long copy.
- No hard drop shadows, no glassmorphism, no flat-bright illustration.
