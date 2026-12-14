# Prototype QA — 14 December 2026

Scope: source and interaction-state checks on the illustrated working draft and original-art scaffold (commit eff89e151eec7a26e174fd0d559167ac1893fcc1).

## Results
33/33 automated checks passed:
- Unique HTML IDs; all statically referenced IDs exist.
- JavaScript syntax checks for main.js, story.js and preview-content.js.
- In both modes: initial scene, separation of preview content, next/previous navigation, chapter tabs, scene-five decision visibility, three choices, choice result/reset, final scene, archive evidence progress, comparison, evidence reset, and digital archive output changes.

These checks used a simulated DOM/event harness, not a real browser. The public GitHub Pages URL could not be reached by the available testing environment. Visual layout, actual image loading, keyboard/screen-reader behavior, mobile rendering and deployed links are not verified. Do not treat these results as final browser acceptance.

## Manual acceptance checklist
- [ ] Open the deployed URL in a private browser window; confirm no login prompt.
- [ ] Test desktop, 390px mobile, and tablet widths; check horizontal overflow and font fallback.
- [ ] Inspect all eight scenes, character art and ornamental crop alignment.
- [ ] Test all three decisions, evidence expansion, progress, reset and record comparison.
- [ ] Test both digital archive modes.
- [ ] Navigate with keyboard only; check focus, reading order and descriptive alternative text.
- [ ] Enable reduced motion; confirm the page remains understandable.
- [ ] Replace all creative placeholders with personally created or appropriately licensed non-AI content.
- [ ] Remove all AI-generated preview artwork and sample creative text and the preview route before submitting.
- [ ] Verify final credits, course references and accessible project link.
- [ ] Recount the concept description after personal revision; target 300 words excluding references.

The 300-word concept draft is in docs/CONCEPT-DRAFT.md. The generated art, dialogue, and fictional records are reference drafts only, not eligible final creative materials under the assignment instructions.
