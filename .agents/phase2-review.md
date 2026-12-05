# Phase 2 Review — Architecture and Design System

## Build evidence

Commit `79c8ded` message records:
- `tsc -b && vite build` — PASSED (0 errors)
- `npx tsc --noEmit` — PASSED (0 errors)
- `oxlint` — EXIT 0 (1 expected warning: Date purity in Footer)

Independently verified: `tsc -b` exits 0 in the workspace.

---

## Findings

### BLOCKER — SectionHeading renders invisible title on the Contact section

**File:** `src/components/common/SectionHeading.tsx` line 18  
**File:** `src/components/sections/Contact.tsx` lines 7–8

`SectionHeading` unconditionally applies `text-primary-navy` (`#082553`) to its `<h2>`. The `Contact` section has `className="bg-bg-dark py-section"`, where `bg-dark` resolves to `#082553`. The resulting heading is the same color as the background — zero contrast, invisible text.

The `Contact` section passes no `className` override to `SectionHeading` to correct this. The component's prop API has no `titleColor` or `dark` variant prop, so the only escape hatch is the passthrough `className`, which is not used here.

This is not a speculative future problem: the stub as committed already demonstrates the broken usage. `SectionHeading` is a reusable Phase 2 component; establishing it in a state where it cannot be safely used on dark backgrounds violates the reusability requirement and means Phase 3 inherits a defective API.

**Consequence:** The "Contact Us" heading is invisible in the rendered output. Any Phase 3 implementation that re-uses `SectionHeading` on the dark Contact section must work around this.

**Correction:** Add a `theme?: 'light' | 'dark'` (or `titleColor`) prop to `SectionHeading` and apply `text-text-on-dark` when `theme === 'dark'`. Alternatively pass `className="text-text-on-dark"` from `Contact.tsx`, but adding the prop is cleaner. The `Contact` section should then pass `theme="dark"`.

---

## Non-blocking observations (informational only, no action required for approval)

**Container uses an arbitrary value instead of the defined token.**  
`Container.tsx` line 8 uses `max-w-[1280px]` (JIT arbitrary). The `tailwind.config.js` defines `maxWidth: { 'container': '1280px' }` specifically for this purpose, but it goes unused. This creates a silent divergence — if the max-width design token is changed in config it won't affect `Container`. Flagged for awareness; not a correctness or accessibility failure in Phase 2.

**SectionHeading centered subtitle does not center its block.**  
When `align="center"`, the subtitle `<p>` has `max-w-2xl` but no `mx-auto`. The paragraph box starts from the left edge and text is centered only within the box. This is cosmetically off for centered sections but only manifests with longer subtitles. Stubs only in Phase 2.

**Logo uses inline `style` hex values and SVG fill hex values.**  
`Logo.tsx` lines 10–11 and 29–30 use raw hex strings (`#082553`, `#F58220`, `#FFFFFF`). These match the brand palette exactly. This is acceptable for an SVG inline mark where Tailwind class tokens cannot drive SVG `fill` attributes, and the values are correct. The comment correctly notes this is a placeholder pending the real logo asset.

---

## Checklist summary

| Item | Result |
|---|---|
| TypeScript correctness (no implicit `any`, proper interfaces) | PASS |
| React import usage correct for React 19 (`react-jsx` transform) | PASS |
| Tailwind token consistency in `className` attributes | PASS (minor gap: Container arbitrary value) |
| No hardcoded hex in `className` attributes | PASS |
| Semantic HTML (`header`, `nav`, `main`, `footer`, `section`) | PASS |
| Aria attributes on interactive elements | PASS (mobile menu button: `aria-label`, `aria-expanded`, `aria-controls`) |
| Component single-responsibility | PASS |
| Import paths resolve | PASS |
| Phase boundary: stubs only, no real section content | PASS |
| Design tokens: brand colors correct | PASS |
| Design tokens: typography tokens correct | PASS |
| Folder architecture matches spec | PASS |
| Build result | PASS (coder + independent tsc verify) |
| **SectionHeading usable on dark backgrounds** | **FAIL** |
