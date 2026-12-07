---
name: Nikole Koch
description: Patternmaker and sample maker; bags shown as drafted pattern pieces on a cutting table.
colors:
  plum: "#6A1E3A"
  plum-deep: "#521630"
  olive: "#7A8B3C"
  olive-ink: "#56622A"
  ivory: "#F4EFEA"
  tag: "#E9DFCF"
  tag-edge: "#D8CBB4"
  charcoal: "#2B2B2B"
  ink-soft: "#57504B"
typography:
  display:
    fontFamily: "'Playfair Display Variable', Georgia, serif"
    fontSize: "clamp(3.6rem, 9vw, 7.6rem)"
    fontWeight: 450
    lineHeight: 0.86
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Playfair Display Variable', Georgia, serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Playfair Display Variable', Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.15
  lede:
    fontFamily: "'Playfair Display Variable', Georgia, serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "'Montserrat Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-note:
    fontFamily: "'Montserrat Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "'Montserrat Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.14em"
  label-action:
    fontFamily: "'Montserrat Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  hairline: "2px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  seam-inset: "9px"
  piece-pad: "22px"
  piece-pad-compact: "16px"
  table-gap: "clamp(24px, 3vw, 44px)"
  section-head: "56px"
  section: "96px"
  section-wide: "140px"
components:
  button-solid:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.ivory}"
    typography: "{typography.label-action}"
    rounded: "{rounded.hairline}"
    padding: "0 22px"
    height: "48px"
  button-solid-hover:
    backgroundColor: "{colors.plum-deep}"
    textColor: "{colors.ivory}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.plum}"
    typography: "{typography.label-action}"
    rounded: "{rounded.hairline}"
    padding: "0 22px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.ivory}"
  pattern-piece:
    backgroundColor: "{colors.tag}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.none}"
    padding: "22px 22px 20px"
  construction-slip:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-note}"
    rounded: "{rounded.none}"
    padding: "18px 18px 16px"
  nav-link:
    textColor: "{colors.charcoal}"
    typography: "{typography.label-action}"
    padding: "8px 0"
  nav-mark:
    textColor: "{colors.plum}"
    typography: "{typography.title}"
---

# Design System: Nikole Koch

## Overview

**Creative North Star: "The Cutting Table"**

Everything sits on a warm ivory work table. The work arrives as oak-tag pattern pieces: buff card panels with cut notches, a dashed seam-allowance line inset from the edge, and a plum grainline arrow. Each piece carries a label written in the voice of a tech pack (small tracked Montserrat for the field, plain Montserrat for the fact) and the bag's name in Playfair italic plum, as if signed on the piece. Sections are divided by a dashed charcoal cut line with a pair of shears, as on a marker.

The palette is the brand guide, pinned: Deep Plum for names, actions and the grainline; Warm Ivory as the table; Charcoal for text and cut lines; Olive only to mark the pattern stage against plum's sample stage. The oak-tag buff is the system's one added material colour. Density is generous at section level and tight inside a piece, where the notes read like a spec card.

The interface recedes so the objects lead. Pieces sit at slight, varied tilts (up to 2 degrees) as if laid down by hand, straighten and lift on hover, and the hero pieces settle once onto the table on load. No gloss, no gradients, no rounded cards, no photographic moodiness.

Motion uses one easing curve, a strong ease-out (`cubic-bezier(.16, 1, .3, 1)`), for every transition. Durations: 0.2s for buttons, 0.45s for a piece's straighten-and-lift, 0.5s for the slip. Entrance: the hero pieces **settle** once over 1.1s from 14px above the table and at 2.2 times their resting tilt, with the in-air shadow, the sample piece 0.12s after the pattern piece. Bag-table pieces do not animate on entry. Under `prefers-reduced-motion: reduce` all animation is removed and transitions are near-instant, so pieces appear at rest.

**Key Characteristics:**
- Ivory table, oak-tag pieces, plum ink: three materials, one accent.
- Pattern-making marks as the only ornament: notches, seam-allowance dashes, grainline arrows, cut lines.
- Two voices: Playfair for names and headings, tracked Montserrat for spec fields.
- Hand-laid tilt at rest, square on interaction.
- Square corners everywhere except the 2px hairline on buttons and focus rings.

## Colors

A brand-pinned plum-on-ivory palette with a buff card material and an olive stage marker.

### Primary
- **Deep Plum** (#6A1E3A): the one accent. Bag and project names (Playfair italic), the display name, emphasised words in headings, button fill and outline, grainline arrows, process arrows, the construction-slip top rule, the signature mark, focus rings, text selection. 9.9:1 on ivory, 8.6:1 on oak tag.
- **Plum Deep** (#521630): hover fill for the solid button only.

### Secondary
- **Stage Olive** (#7A8B3C): marks Stage 1 (Pattern) as a small square swatch against plum's round Stage 2 (Sample) swatch. A graphic mark, not a text colour (3.3:1 on ivory).
- **Olive Ink** (#56622A): the text-safe olive (5.8:1 on ivory, 5.0:1 on oak tag), reserved for any olive words. Declared, not yet used on a shipped page.

### Neutral
- **Warm Ivory** (#F4EFEA): the table. Page background, notch cut-outs (notches are drawn in the table colour so they read as removed card), the construction slip, button text on plum.
- **Oak Tag** (#E9DFCF): pattern pieces, the construction-notes ticket on detail pages, the experience sheet.
- **Oak Tag Edge** (#D8CBB4): the 1px under-edge of a piece and the sheet border; the thin rule inside the ticket.
- **Charcoal** (#2B2B2B): body text and headings, cut lines, the spec list's top rule.
- **Soft Ink** (#57504B): secondary text: spec field labels, summaries, captions, stage notes, footer meta. 6.9:1 on ivory, 6.0:1 on oak tag.

### Named Rules
**The Pinned Palette Rule.** Plum, ivory, charcoal and olive are the client's brand guide and are not tuned. New colours enter only as materials of the table (as oak tag did), never as new accents.

**The Two Stages Rule.** Olive means pattern; plum means sample. Never swap them, and never use olive as a general accent.

## Typography

**Display Font:** Playfair Display Variable, upright and italic (with Georgia)
**Body Font:** Montserrat Variable (with Helvetica Neue, Arial)

**Character:** A romantic high-contrast serif for everything that is named, against a geometric sans set small and tracked for everything that is measured. Both families are brand-pinned and self-hosted via Fontsource.

### Hierarchy
- **Display** (450, clamp(3.6rem, 9vw, 7.6rem), 0.86, -0.03em): the name in the hero only. First word plum upright, second word charcoal italic and indented half an em. The detail-page bag name uses the same voice at clamp(2.6rem, 6.4vw, 5.6rem), plum italic, max 16ch.
- **Headline** (400, clamp(2.4rem, 5.2vw, 4.4rem), 0.95, -0.025em): section headings in charcoal, with one emphasised phrase in plum italic.
- **Title** (italic 500, 1.375rem, 1.15): bag and project names on pieces, the nav mark, footer email, pager links. Always plum.
- **Lede** (Playfair 400, clamp(1.1rem, 1.5vw, 1.3rem), 1.5, max 34ch): the one introductory sentence under the hero name; italic at 1.05rem for a bag's special note.
- **Body** (Montserrat 400, 1rem, 1.6, 60 to 62ch): paragraphs. Spec values and notes drop to 0.875 to 0.9375rem at 1.4 to 1.45.
- **Label** (Montserrat 600, 0.6875rem, 0.14em, uppercase): spec field names (Outer, Closure, Lining), stage tags, type and number lines, captions, the cut-line word. Soft ink by default, plum when it heads a ticket or sheet.
- **Action label** (Montserrat 600, 0.75rem, 0.14em, uppercase): buttons and navigation links.

### Named Rules
**The Named and Measured Rule.** If it is a name, it is Playfair (italic, plum, when it names a piece). If it is a field or a measurement, it is the tracked Montserrat label. The label always sits beside or beneath a fact; it never stands alone above a heading as decoration.

## Layout

A single fluid gutter (clamp(20px, 4vw, 56px)) frames every section; there is no fixed max-width container except the range sequence (1240px). Section heads are a two-column grid (heading left, a 32rem note right, bottom-aligned) that collapses to one column under 820px.

The hero is two columns (intro 1fr, pieces 1.08fr). The pieces overlap: the sample piece is offset down 110px and pulled left 22% over the pattern piece, joined by a dashed plum arrow. Under 900px the hero becomes a single column with a reordered stack (name, lede, actions, pieces, spec list).

The bag table is 3 columns, 4 at 1280px and up, 2 under 1100px, 1 under 560px. Every other piece (staggered by column count) drops 56 to 64px so the table reads as laid out by hand, not gridded. Gap: 40px rows, clamp(24px, 3vw, 44px) columns.

Vertical rhythm is generous between sections (96px under the hero, 140px before range, 160px before about, 96px before the footer) and tight inside pieces (22px pad, 9px seam inset, 4 to 16px between label lines). Detail pages use a sticky 20rem notes ticket beside a fluid photo grid (auto-fit, min 340px), one column under 900px.

## Elevation & Depth

Depth is physical and low: pieces are card lying on a table. A piece has a 1px oak-tag-edge under-edge plus a long, soft, negatively spread shadow below; on hover it lifts 4px and the shadow lengthens. Cut-out photographs on pieces carry their own soft drop shadow. Nothing else casts a shadow: buttons, nav, the sheet and the slip are flat.

### Shadow Vocabulary
- **Piece at rest** (`box-shadow: 0 1px 0 #D8CBB4, 0 18px 36px -26px rgba(43,43,43,.55)`): every pattern piece and the detail-page notes ticket.
- **Piece lifted** (`box-shadow: 0 1px 0 #D8CBB4, 0 26px 44px -26px rgba(43,43,43,.6)`): bag piece on hover and focus.
- **Piece in the air** (`box-shadow: 0 40px 60px -30px rgba(43,43,43,.5)`): start frame of the settle keyframe only.
- **Cut-out object** (`filter: drop-shadow(0 14px 14px rgba(43,43,43,.22))`): background-removed bag and upholstery photographs.

### Named Rules
**The Card-on-Table Rule.** Only things that are physically pattern pieces get a shadow, and the shadow always falls downward and soft. No ambient glows, no hard offsets, no shadows on controls.

## Shapes

Square corners on every surface: pieces, ticket, sheet, slip, photographs. The only radius is a 2px hairline on buttons and focus outlines. Pieces are defined by pattern-making marks rather than borders: a 1px dashed seam-allowance line inset 9px (8px on the ticket) at 28% charcoal; triangular notches cut into the top edge (at 46%) and right edge (at 38%), drawn in the table colour; a plum double-ended grainline arrow (10px wide, 72px tall) near the top right. Dividers are dashed: the cut line is a 1.5px charcoal dash at 70% opacity; the footer and pager rules are 1.5px dashes at 50%. Solid rules are reserved for spec structures (the 1.5px charcoal rule over the hero spec list and under the ticket heading; the 1.5px plum rule on the slip).

## Components

### Buttons
Tailored and plain: a rectangle of plum with a stitched-tight label.
- **Shape:** near-square (2px radius), 1.5px plum border, 48px minimum height, 22px side padding, 10px gap to an optional 14px stroke icon.
- **Solid:** plum fill, ivory action label. Hover: plum-deep fill.
- **Line:** transparent, plum label and border. Hover: fills plum, label turns ivory.
- **Active:** presses 1px down. Transitions on background, colour and transform at 0.2s on the ease-out curve.
- **Focus:** 2px plum outline, 3px offset (global).
- Pairs are always one solid and one line, the solid first.

### Pattern Piece (signature)
The unit of the whole system: a bag or project presented as a piece of oak tag.
- **Surface:** oak tag, square corners, piece-at-rest shadow, dashed seam-allowance line inset 9px.
- **Marks:** top and side notches; plum grainline on bag pieces.
- **Content:** a photograph (4:5, square at lg size and on phones) either cut out and centred with a drop shadow, or full-bleed cover; then a label block: the name in plum Playfair italic, a one-line materials summary in soft ink, and a label line (type, No. 00).
- **Rest:** rotated by a small per-piece tilt between -1.1 and 1 degrees.
- **Hover / Focus:** rotates square, lifts 4px, shadow lengthens; 0.45s ease-out. Focus outline offset 6px.

### Construction-Note Slip
The signature interaction. On hover-capable devices, an ivory slip rises from the bottom of a bag piece (inset to the seam line, 9px) to cover the label with the full construction notes: a two-column list of label fields and 0.875rem values, under a 1.5px plum top rule. Slides from 101% to 0 over 0.5s ease-out on hover or focus. On touch devices the slip is not rendered; the detail page carries the notes.

### Construction-Notes Ticket
The detail-page form of the slip: a sticky oak-tag panel with seam line and top notch, a plum label heading over a 1.5px charcoal rule, the field list, an optional Playfair italic note above a tag-edge rule, and a credit line.

### Stage Label
On hero pieces: the piece name in plum italic, then a label line led by a 9px stage swatch (olive square for Pattern, plum circle for Sample), then optional notes and a plum link to the bag.

### Cut Line
The section divider: a shears glyph (inline SVG, 18px), the label "Cut here", then a dashed 1.5px charcoal rule running to the gutter. Decorative; hidden from assistive tech.

### Navigation
Name mark at left in plum Playfair italic (1.375rem); links at right in the action label, charcoal, 8px vertical padding, underline and plum on hover. Wraps on narrow screens; under 560px links tighten to 0.625rem and 0.1em tracking.

### Footer
Centred: the Nikole Diane signature, masked and filled plum; a soft-ink label line; the email in plum Playfair italic. Separated from content by a 1.5px dashed rule.

## Do's and Don'ts

### Do:
- **Do** present every bag or pattern as a pattern piece: oak tag (#E9DFCF), square corners, 9px dashed seam inset, notches in the table colour.
- **Do** name pieces in Playfair italic plum and label their facts with the 0.6875rem tracked Montserrat label beside each fact.
- **Do** lay pieces at small, varied tilts (up to 2 degrees) and square them on hover or focus.
- **Do** keep olive for the pattern stage and plum for the sample stage.
- **Do** divide major sections with the dashed charcoal cut line.
- **Do** keep every transition on the single ease-out curve and respect reduced motion.

### Don't:
- **Don't** introduce a new accent colour or tune the brand hexes.
- **Don't** round corners beyond the 2px button hairline, or put pieces in rounded cards.
- **Don't** shadow controls or flat panels; shadows belong to pieces lying on the table.
- **Don't** use olive (#7A8B3C) for text; use olive ink.
- **Don't** set a tracked uppercase label alone above a heading as a decorative eyebrow.
