# Sarvam Design System For Page Generation

This document captures the practical design rules that emerged from studying Sarvam's homepage, brand page, Akshar, Studio, Samvaad, and startup program pages, plus the manual correction work done while building the assignment pages.

## Core Principle

Sarvam looks calm, premium, and deliberate.

It does not look like:

- generic AI SaaS
- glossy enterprise dashboard software
- a modern startup template with too many gradients
- a loud developer conference microsite

It does look like:

- an editorial technology company
- a product-led brand with restrained motion
- a system built for deployment and trust

## Typography

Use this split consistently:

- display / hero / large section headings:
  - `Season Mix` style
- body / nav / UI / labels / card titles / FAQs:
  - `Matter` style

Rules:

- headlines should feel composed, not oversized
- section headings can be smaller than expected if spacing carries the drama
- card headings should usually be sans, bold, and practical
- avoid decorative type tricks

## Spacing

Sarvam pages breathe.

Rules:

- use wider outer page padding than a typical startup site
- keep strong vertical gaps between hero, trust strip, and first real section
- cards need visible internal breathing room between title and body
- FAQ rows should not feel cramped
- campaign pages need even more breathing room than product-detail pages

## Color System

Use color with restraint.

Shared base:

- white / warm off-white reading backgrounds
- deep ink / navy text and stage backgrounds
- pale blue / periwinkle lower glows
- faint borders

Module gradients can use:

- lavender / blue
- green / blue
- blush / lavender
- amber / orange

Rules:

- product modules may use stronger gradient panels
- campaign/program pages should use gradients more sparingly and inside contained cards
- avoid making the whole page one giant colored slab

## Borders, Radius, and Surfaces

- rounded shells should feel premium and restrained
- borders should be soft and faint
- cards should feel quiet, not glassy and flashy
- white shells and inset framing recur often

## Motion

Motion should be ambient, not performative.

Good uses:

- subtle reveal on scroll
- single-open FAQ accordion
- footer glow strengthening as the user approaches the footer
- soft hero orbit or motif motion for campaigns

Avoid:

- flashy stagger overload
- aggressive parallax
- motion that distracts from reading

## Product Page Grammar

Product pages typically use:

- centered hero with motif + product label + editorial headline
- short subhead
- compact CTA row
- framed poster / video / product-stage below the copy
- proof strip
- large 2-column feature panels
- `Questions? Answers.` FAQ
- dark or cool pre-footer CTA

Use this for:

- products
- APIs
- models
- capabilities
- platform features

## Campaign / Event / Program Grammar

Campaign/program pages typically use:

- lighter hero treatment
- more welcoming CTA language
- smaller modular visuals
- icon-led or motif-led cards
- tracks / who should apply / what teams get / judging / timeline
- less product-demo framing

Use this for:

- hackathons
- startup programs
- builder challenges
- announcements
- ecosystem campaigns

## Reusable Sarvam Modules

### Product Modules

- `Built for` icon-card strip
- `Platform primitives` row
- `Use case` 2-over-3 grid
- large feature panel with expandable left rail
- `Questions? Answers.` accordion
- product-stage hero

### Campaign / Program Modules

- track cards
- who-should-apply cards
- benefits grid
- judging row
- timeline strip
- lighter CTA band

## Motifs and Visual Assets

Use motifs and branded assets intentionally.

What we learned:

- motifs can work as contained icon cards, not just decoration
- product pages may borrow motif geometry, but should stay product-demo led
- campaign pages can use motifs more freely in lighter, orbit-like or modular hero treatments
- startup-program style pages use smaller visual tiles rather than giant product slabs

Use the provided asset bank as reference material:

- `site/assets/motifs`
- `site/assets/studio`
- `site/assets/akshar`
- `site/assets/startup`
- `site/assets/prod-con-*`
- `site/assets/built-for-*`

## Final Check

Before finalizing a page:

- Does it feel like Sarvam?
- Did you pick the right page family?
- Is the spacing generous enough?
- Are serif and sans being used in the right places?
- Are colors restrained and purposeful?
- Are motifs helping rather than decorating?
