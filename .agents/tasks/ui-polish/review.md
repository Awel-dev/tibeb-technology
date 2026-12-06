# UI Polish Review

## Evidence Summary

Two commits cover the change set:
- `498001e` — responsive spacing, sizing, and typography polish pass (11 files)
- `5152604` — fix Contact h2 `lg:text-4xl` (prior finding B1 resolved)

Build evidence (recorded in commit messages): `npm run build ✓`, `npx tsc --noEmit ✓`, `npm run lint ✓`.

---

## Checklist Results

| Item | Result |
|---|---|
| Container `px-4 sm:px-6 lg:px-8` | ✓ Container.tsx:8 |
| h1 `text-4xl sm:text-5xl lg:text-6xl` | ✓ Hero.tsx:51 |
| h2 `text-2xl sm:text-3xl lg:text-4xl` | ✓ All sections (About:47, Services:28, CoreValues via SectionHeading:22, WhyChooseUs via SectionHeading:22, Approach:68, Contact:20 — fixed in 5152604) |
| ContactCTA h2 `text-3xl sm:text-4xl lg:text-5xl` | ✓ Acceptable — CTA headline, not a section h2 |
| Hero `py-16 lg:py-28` | ✓ Hero.tsx:37 |
| Sections `py-16 lg:py-24` | ✓ About, Services, CoreValues, WhyChooseUs, Approach, ContactCTA, Contact |
| CTA buttons `w-full sm:w-auto` | ✓ Hero:69/76, ContactCTA:19, Contact:222 |
| CoreValues grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6` | ✓ CoreValues.tsx:22 |
| Services grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` | ✓ Services.tsx:43 |
| **Services grid gap `lg:gap-6` missing** | **✗ Services.tsx:43 — `gap-4 sm:gap-5` only** |
| WhyChooseUs grid (2-col max) gap | ✓ `gap-4 sm:gap-5` appropriate for a fixed 2-column grid |
| No hardcoded px widths on card/grid elements | ✓ `max-w-[520px]` is an image wrapper, not a card/grid element |
| No fixed heights breaking on mobile | ✓ Image heights use `h-56 sm:h-72 lg:h-[...]` with `object-cover` |
| No new sections or components | ✓ 8 section files, 4 common, 2 layout — unchanged |
| No copy/text changes | ✓ |
| No brand color/token changes | ✓ |
| Overflow handled | ✓ `overflow-hidden` on all sections with decorative elements |
| No duplicate/conflicting Tailwind classes | ✓ Services card `border border-gray-200 border-t-[3px] border-t-accent-orange` stacks intentionally (top 3px override); `hover:bg-white/8` and `text-white/8` are valid JIT values confirmed by passing build |

---

## Blockers

### B1 — Services grid missing `lg:gap-6`

**File:** `src/components/sections/Services.tsx`, line 43

**Current code:**
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
```

**Required by spec:** Responsive card grids must use `gap-4 sm:gap-5 lg:gap-6`.

**Consequence:** At desktop (≥1024 px) the Services grid uses a 20 px column/row gap instead of the specified 24 px. All other grids (CoreValues, WhyChooseUs) apply the full three-step gap scale; Services is inconsistent.

**Correction:** Add `lg:gap-6` to the Services grid class:
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
```
