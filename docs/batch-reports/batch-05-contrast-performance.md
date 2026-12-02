# Batch 5 — Color Contrast and Performance

## Summary

Improved rating text and selected form-control contrast while keeping the navy, white, and gold palette. Optimized three large posters and both Home backgrounds, keeping all original files. Added intrinsic poster dimensions and deferred the final eight catalog posters. The revised image references deliver **3,169,147 fewer image bytes** when all five derivatives are requested.

## Files Modified

| Path | Change |
| --- | --- |
| `css/index_style.css` | Darkened review stars, pointed the Home backgrounds at optimized copies, and preserved poster proportions at all widths. |
| `css/product_style.css` | Darkened catalog stars and preserved poster proportions at all widths. |
| `css/booking.css` | Darkened screening control borders. |
| `css/payment.css` | Darkened the checked payment-method border and native radio accent. |
| `html/index.html` | Added poster dimensions and updated three poster paths. All five Home posters stay eager. |
| `html/product.html` | Added poster dimensions, updated the same three paths, and applied native lazy loading to the final eight posters. |
| `js/booking.js` | Updated only the three matching poster paths. |
| `images/pacific-rim-optimized.jpg` | Added a smaller Pacific Rim poster. |
| `images/home-alone-optimized.jpg` | Added a smaller Home Alone poster. |
| `images/turbo-optimized.jpg` | Added a smaller Turbo poster. |
| `images/background-cinema-optimized.jpg` | Added a same-dimension JPEG of the Home hero background. |
| `images/seatsbackground-optimized.jpg` | Added a same-dimension JPEG of the featured section background. |
| `docs/batch-reports/batch-05-contrast-performance.md` | Recorded the implementation and checks. |

## Contrast Changes

Ratios use WCAG relative luminance. Thresholds are 4.5:1 for normal text, 3:1 for qualifying large text, and 3:1 for relevant visual control indicators.

| Element and background | Before | After |
| --- | ---: | ---: |
| Catalog rating stars on white | 2.24:1 | 5.72:1 |
| Home review stars on the translucent white card, conservatively composited over black | 1.98:1 | 5.06:1 |
| Checked payment-method border and radio accent against the payment panel | 1.69:1 | 5.44:1 |
| Booking screening control borders against the white form | 2.61:1 | 3.50:1 |
| White premium seat text on blue | 5.03:1 | 5.03:1 |
| Dark gold booking reference on the white receipt | 6.73:1 | 6.73:1 |
| White and navy focus indicator layers against each other | 17.13:1 | 17.13:1 |
| Selected seat check mark against the gold fill | 10.56:1 | 10.56:1 |

Batch 3 had already corrected premium-seat and receipt-reference contrast. The focus styles and seat selection indicators were preserved. Computed styles in WebKit confirmed the main rating, payment-state, and receipt colors. Image pixel measurements gave conservative white-text contrast floors of **6.05:1 → 5.94:1** for the hero and **4.39:1 → 4.22:1** for the featured background. The hero exceeds the normal-text threshold. The featured title remains large at all breakpoints and exceeds its 3:1 threshold. Both designs retain their original crop and need no new overlay.

## Image Optimization

| Asset | Original dimensions and bytes | Optimized dimensions and bytes |
| --- | --- | --- |
| Pacific Rim poster | 2160 × 2880, 2,204,731 B | 660 × 880, 261,574 B |
| Home Alone poster | 1335 × 1985, 469,758 B | 592 × 880, 210,143 B |
| Turbo poster | 1000 × 1482, 247,475 B | 594 × 880, 181,329 B |
| Home hero background | 1120 × 589, 495,840 B | 1120 × 589, 95,698 B |
| Featured seating background | 940 × 577, 640,733 B | 940 × 577, 140,646 B |
| **Total for these references** | **4,058,537 B** | **889,390 B** |

The five references use **78.1% fewer file bytes**. The Pacific Rim poster alone is **88.1% smaller**. The new poster widths cover about 3× the 220 CSS-pixel Booking poster width. HTML dimensions reserve the intrinsic aspect ratios while existing CSS controls display size. The first eight catalog posters, logos, and Home backgrounds keep their eager behavior. The originals remain in the repository. These are measured asset sizes, with no measured page-load time or Core Web Vitals claim.

## Testing Results

| Result | Check |
| --- | --- |
| Passed | WebKit confirmed that all eight lazy posters were deferred at startup on cold catalog visits at 320 and 1440 px. All 16 posters decoded after scrolling. An initial mobile check reused a warm origin. Separating the test origins resolved that test artifact. |
| Passed | WebKit verified intrinsic dimensions, proportional fitting, and no page overflow on the sampled Home, Movies, Booking, and Payment views. Card geometry was unchanged at 1440 px. The maximum catalog card difference at 320 px was 0.18 CSS px. |
| Passed | WebKit loaded the optimized Pacific Rim poster on Booking, verified seat state and check mark, read the corrected Payment radio styles, and restored a readable receipt reference. |
| Passed | Local asset path checks, image byte counts, worst-pixel background contrast checks, side-by-side review of all five derivatives, and `git diff --check`. |
| Unverified | Manual keyboard focus painting, cross-browser and physical-device testing, production transfer timing, and new Web Vitals measurements. The WebKit harness did not activate `:focus-visible` using programmatic seat focus. The shared focus CSS and its computed color contrast were checked independently. |

## Visual Preservation

The same artwork, crop, labels, and responsive card grids remain. Side-by-side image comparisons at display-like sizes showed no conspicuous compression artifacts. Color changes are scoped to reading and control states. Checkout logic, validations, storage, printing, and trailer sources remain as before.

## Proposed Git Commit Message

```text
Batch 5: Improve accessibility contrast and asset performance

Changes
- Darken rating stars and screening and payment control indicators.
- Serve smaller copies of the heaviest posters and Home backgrounds
  while retaining the source images.
- Add intrinsic poster dimensions and defer the final eight catalog posters.
- Document measured contrast, asset savings, and browser verification.
```

## Remaining Issues

Manual keyboard focus and broader browser checks remain open. Production Lighthouse timing, layout-shift metrics, and CDN behavior can be measured once a preview deployment is available.
