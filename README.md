# Sarvam Marketing Assignment

This folder contains a reusable AI page-generation system for Sarvam, plus two sample pages generated and refined with that system.

The goal is not only to show two finished pages. The goal is to show a workflow artifact that can be used in Cursor or Claude to generate new Sarvam-style pages reliably.

## What This Package Contains

### 1. Reusable workflow artifacts

- a Cursor rules file
- shared design and copy system docs
- separate workflows for:
  - product pages
  - campaign / event / program pages
- prompt templates for both page families
- input brief templates
- QA checklists

### 2. Sample outputs

- a fictional product page
- a fictional hackathon / campaign page

### 3. Shared static site implementation

- HTML/CSS/JS used to build and preview both sample pages

## Why The Workflow Is Split In Two

One of the main learnings from studying Sarvam's site is that the brand is shared, but the page grammars are not.

- Product pages:
  - sparse
  - editorial
  - product-demo and deployment led
  - closer to Akshar / Studio / Samvaad

- Campaign / event / program pages:
  - lighter
  - more modular
  - more welcoming
  - participation-led
  - closer to Sarvam's startup-program style pages

The system in this folder encodes that split explicitly so a generator does not blend both page families into one generic outcome.

## Workflow Structure

### Core rules

- [.cursor/rules/sarvam-page-generator.mdc](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/.cursor/rules/sarvam-page-generator.mdc)

### Shared reference docs

- [docs/brand-voice.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/brand-voice.md)
- [docs/design-system.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/design-system.md)
- [docs/copy-system.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/copy-system.md)
- [docs/reference-inventory.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/reference-inventory.md)

### Page-family workflows

- [docs/workflows/product-page-workflow.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/workflows/product-page-workflow.md)
- [docs/workflows/campaign-page-workflow.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/workflows/campaign-page-workflow.md)

### System prompts

- [docs/prompts/product-page-system-prompt.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/prompts/product-page-system-prompt.md)
- [docs/prompts/campaign-page-system-prompt.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/prompts/campaign-page-system-prompt.md)

### Input templates

- [docs/templates/product-brief-template.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/templates/product-brief-template.md)
- [docs/templates/campaign-brief-template.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/templates/campaign-brief-template.md)

### Cursor quickstart

- [docs/cursor-quickstart.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/cursor-quickstart.md)

### QA checklists

- [docs/qa/product-page-qa.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/qa/product-page-qa.md)
- [docs/qa/campaign-page-qa.md](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/docs/qa/campaign-page-qa.md)

## How To Use This In Cursor

### For a product page

1. Start with the product brief template.
2. Provide the brief to Cursor.
3. Use the product page system prompt.
4. Point Cursor at the shared docs and product workflow.
5. Require a final self-check against the product QA checklist.

Recommended inputs:

- `docs/templates/product-brief-template.md`
- `docs/prompts/product-page-system-prompt.md`
- `docs/design-system.md`
- `docs/copy-system.md`
- `docs/workflows/product-page-workflow.md`
- `docs/qa/product-page-qa.md`

### For a campaign / event / program page

1. Start with the campaign brief template.
2. Provide the brief to Cursor.
3. Use the campaign page system prompt.
4. Point Cursor at the shared docs and campaign workflow.
5. Require a final self-check against the campaign QA checklist.

Recommended inputs:

- `docs/templates/campaign-brief-template.md`
- `docs/prompts/campaign-page-system-prompt.md`
- `docs/design-system.md`
- `docs/copy-system.md`
- `docs/workflows/campaign-page-workflow.md`
- `docs/qa/campaign-page-qa.md`

## Sample Pages

### Product page

- [site/sarvam-pravaah.html](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/site/sarvam-pravaah.html)
- fictional product: `Sarvam Pravaah`

### Campaign / event page

- [site/sarvam-builder-summit.html](/Users/kayansatwani/Documents/New%20project/sarvam-marketing-assignment/site/sarvam-builder-summit.html)
- fictional campaign: `India Builds AI`

## Run Locally

```bash
cd "/Users/kayansatwani/Documents/New project/sarvam-marketing-assignment/site"
python3 -m http.server 8000
```

Then open:

- [http://localhost:8000](http://localhost:8000)

## Reference Basis

This system was built by studying:

- Sarvam's live brand and homepage patterns
- Akshar
- Studio
- Samvaad
- startup-program style pages
- shared motifs and saved local assets

It also incorporates manual corrections from building the two sample pages, especially:

- product vs campaign page-family separation
- typography split between display and UI
- Sarvam's sparse copy rhythm
- `Questions? Answers.` FAQ pattern
- startup-program style campaign modules

## Success Criteria

A generated page should:

- feel recognizably Sarvam
- pick the right page family
- stay grounded and technically legible
- use spacing and hierarchy correctly
- avoid generic AI SaaS copy
- be implementable as responsive HTML/CSS
