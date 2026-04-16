# Cursor Quickstart

Use this if you want to test the workflow quickly in Cursor with a fresh prompt.

## Product Page Test

### Attach these files

- `docs/prompts/product-page-system-prompt.md`
- `docs/templates/product-brief-template.md`
- `docs/design-system.md`
- `docs/copy-system.md`
- `docs/reference-inventory.md`
- `docs/workflows/product-page-workflow.md`
- `docs/qa/product-page-qa.md`

### Then give Cursor a brief like this

```md
Generate a Sarvam product page for a fictional product called Sarvam Rekha.

Product type: enterprise AI platform feature
Core category: multilingual document review and annotation
Primary use case: helping operations teams review, validate, and correct extracted document output before downstream action
What breaks today: teams receive extracted output without enough review structure, provenance, or quality controls
What the product changes: it adds a multilingual review layer with validation queues, correction states, and operator handoffs

Capabilities:
- review queues by language and document type
- field-level validation and correction
- operator handoff and audit trails
- export to downstream systems

Use cases:
- claims review
- KYC operations
- archive clean-up

Proof / trust:
- enterprise-grade controls
- human review in the loop

Primary CTA: Request early access
Secondary CTA: Talk to Sales

Return:
1. the page outline
2. the copy
3. the HTML
4. the CSS notes
5. a final self-check against the product QA
```

## Campaign / Event / Program Test

### Attach these files

- `docs/prompts/campaign-page-system-prompt.md`
- `docs/templates/campaign-brief-template.md`
- `docs/design-system.md`
- `docs/copy-system.md`
- `docs/reference-inventory.md`
- `docs/workflows/campaign-page-workflow.md`
- `docs/qa/campaign-page-qa.md`

### Then give Cursor a brief like this

```md
Generate a Sarvam hackathon page called India Builds AI.

Type: national hackathon
Mission: encourage teams to build useful AI for India
Why it exists: many real Indian workflows still break under language, access, trust, and operating-complexity constraints
Who it is for: students, developers, startups, product teams, and researchers

Tracks:
- AI for rural innovation and sustainable systems
- AI for learning and developer productivity
- AI for retail, commerce, and market intelligence
- AI for enterprise innovation

What teams get:
- access to the stack
- mentorship
- build support
- demo day exposure

Timeline:
- applications open
- shortlist
- build sprint
- demo day

Primary CTA: Apply Now
Secondary CTA: Speak to us

Return:
1. the page outline
2. the copy
3. the HTML
4. the CSS notes
5. a final self-check against the campaign QA
```

## Quick Rule

If the page is about a product, use the product workflow.

If the page is about a mission, challenge, event, or program, use the campaign/program workflow.
