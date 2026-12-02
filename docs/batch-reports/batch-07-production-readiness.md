# Batch 7 — Production Readiness and Vercel Deployment Preparation

## Executive Summary

Diamond Cinema is configured for a build-free static deployment. Local routing, checkout, subscription, and responsive checks passed. Publication is pending owner review of personal identifiers and media permissions, verification of the native print output, and separate deployment approval. No Vercel project was created or deployed.

## Files Modified

| Path | Reason |
| --- | --- |
| `vercel.json` | Redirect the bare URL to the existing homepage at `/html/index.html`. |
| `README.md` | Add local setup, a synthetic checkout walkthrough, browser print instructions, demo limitations, and media credits. Preserve the existing coursework context. |
| `docs/batch-reports/batch-07-production-readiness.md` | Document the release review, verification, and publication steps. |

The repository has six HTML pages under `html/`, with page styles in `css/`, four browser scripts in `js/`, and original and optimized images in `images/`. Reports for Batches 3–6 are present. The subscription and semantic changes from Batches 1 and 2 are in Git history. The baseline was `d2739c9` on `main`, tracking the GitHub personal repository `CusMar26/diamond-cinema`. There was no existing Vercel configuration, local project binding, package manifest, or build output directory.

## Deployment Configuration

| Setting | Value |
| --- | --- |
| Account plan | Vercel Hobby for the stated personal, noncommercial portfolio |
| Repository and production branch | `CusMar26/diamond-cinema`, `main` |
| Framework preset | Other |
| Root directory | Repository root |
| Build command | Override and leave empty to skip build |
| Install command | Default, with no project packages to install |
| Output directory | Repository root (`.`) |
| Routing | Temporary redirect from `/` to `/html/index.html`. Keep Clean URLs disabled. |

The redirect lets the browser resolve links such as `preview.html?movie=pacific-rim` under `/html/`. A rewrite at `/` would leave that address in the browser, so the same link would resolve to `/preview.html`. Using the repository root keeps the sibling asset paths intact. No function, backend, or environment variable is required. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build) · [Vercel routing configuration](https://vercel.com/docs/project-configuration/vercel-json) · [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)

The local HTTP harness applied the rule from `vercel.json` and verified the target, query preservation, and continued access to explicit HTML routes. Actual Vercel routing and HTTPS delivery remain pending. Booking and confirmation storage are scoped to the current tab and origin. Run the hosted checkout on one hostname and in one tab. Opening Payment without a booking shows a recovery message and a Movies link.

## Functional Testing

| Result | Test |
| --- | --- |
| Passed | Local HTTP checks verified all six pages, the root redirect, nested Preview, Booking, and Payment URLs, and 50 unique same-origin link and asset references, including CSS image paths and dynamic Booking posters. |
| Passed | WebKit clicked the Pacific Rim catalog link, verified Preview metadata and its trailer title, and followed the Booking link. The separate edge-case suite passed all 24 cases. |
| Passed | WebKit checked all 48 seats, screening restrictions, **110 QAR** for A1 and E1, data handoff, demo payment, duplicate-submit protection, the receipt reference and values, and restoration on reload. |
| Passed | Subscribe rejected invalid data, confirmed fictional data locally, stayed on the page, and produced no serializable form data. The page still declares `form-action 'none'` and has no university endpoint. |
| Passed | The receipt button invoked a `window.print()` test stub. Source inspection verified A4, 15 mm margins, receipt-only visibility rules, and wrapping declarations. |
| Failed harness, product result unverified | The macOS native print harness did not produce a usable PDF. The receipt export was stopped, and a one-page control without Diamond Cinema code also hit the file-size limit. Actual print dialog behavior, pagination, A4 output, clipping, 48-seat wrapping, and Save as PDF require a normal browser print check. |
| Unverified | YouTube playback and caption availability. The local browser harness blocked external requests. All four JavaScript files parsed, but a full hosted browser console and network review remains pending. |

## Accessibility

All six pages have English language declarations, titles, main landmarks, and valid label and description references. WebKit rechecked seat names and pressed states, booking status text, linked validation feedback and focus, and confirmation focus on submit. Reload restores the receipt without moving focus. The Batch 5 contrast rules remain in place, including 5.72:1 for catalog stars, 5.03:1 for premium seat text, and 6.73:1 for the receipt reference.

Skip links are absent following the earlier requested removal. Manual keyboard traversal, actual focus painting, screen-reader announcements, trailer captions, and PDF tagging remain unverified. These checks do not establish WCAG 2.2 AA conformance.

## Responsive Design

| Viewport | WebKit result |
| --- | --- |
| 320 px | Pass for all pages and confirmed Payment. Seats stay in their rows and scroll inside the map. |
| 375 px | Pass for all pages and confirmed Payment. |
| 430 px | Pass for all pages and confirmed Payment. |
| 768 px | Pass. The Payment form and summary stack. |
| 1024 px | Pass. The Payment form and summary use two columns. |
| 1440 px | Pass. Desktop layouts remain in use. |
| 1920 px | Pass. Desktop layouts remain in use. |

The viewport run checked 49 page and viewport combinations at the seven required widths, breakpoint neighbors, and 200% page zoom. It measured document overflow, navigation and logo bounds, catalog cards, trailer proportions, screening and checkout controls, seat reachability, and confirmation with a full 48-seat list. These are browser layout checks in macOS WebKit. Physical mobile interaction and other browser engines remain open.

## Privacy and Licensing Review

- Student identifiers appear in comments in `html/index.html`, `html/product.html`, `html/subscribe.html`, and `css/subscribe.css`. `Citations.docx` contains populated author and last-editor metadata. These values were not reproduced in this report. Review what should stay in public source, the coursework document, and repository history.
- The footer displays an email and a phone number. Verify they are appropriate for a fictional public demo. Repository-root output may expose supporting files by direct URL. Decide whether the citations document, internal reports, and unused original copies should be included in the deployment, and verify access on the hosted site.
- No common credential-pattern matches or tracked credential-class filenames were found in the current tree. No active university form endpoint or JavaScript debug logging was found. The inspection does not establish that repository history is free of sensitive data.
- `Citations.docx` records sources for backgrounds, movie posters, descriptions, and YouTube embeds. Some references are search pages, listings, or third-party sites and do not document redistribution permission. Verify the exact licenses or permissions for the images and derived copies, and confirm the trailers can be embedded by the appropriate publisher. Review any required credits before making the site public. No artwork or coursework files were removed. [Vercel terms](https://vercel.com/legal/terms)

## Release Blockers

1. Resolve the media permission and attribution review before public hosting.
2. Decide how to handle the student identifiers, document metadata, displayed contact details, and direct access to support files before publishing.
3. Verify the print dialog and saved PDF for a short and a full booking in a normal browser. The local harness failure did not establish a defect in the application.

Commit approval and deployment approval are separate. A connected GitHub branch may trigger deployment on push, so check for an existing integration before any future push intended to prepare publication. [Vercel GitHub integration](https://vercel.com/docs/git/vercel-for-github)

## Proposed Git Commit Message

```text
Batch 7: Prepare Diamond Cinema for Vercel deployment

Changes
- Redirect the root URL to the existing homepage on Vercel.
- Document local setup, demo checkout, subscription, and PDF saving.
- Record browser verification and the remaining publication checks.
```

## Deployment Instructions

After commit approval, create one local Batch 7 commit. Resolve the release blockers and obtain separate publication authorization before pushing, importing, or deploying. No Vercel project or domain has been verified. If an existing project for this repository is confirmed, use it. Otherwise, use the proposed project name `diamond-cinema`, subject to availability.

For an authorized manual deployment, sign in to the owner's Vercel Hobby account, connect GitHub with access to `CusMar26/diamond-cinema`, and ensure the authorized Batch 7 commit is on `main`. In Vercel, select **Add New → Project**, import the repository, confirm `main` as the production branch, and apply the settings above. Select **Deploy** only after publication is authorized. The resulting production URL is public subject to the project's deployment protection settings. Use the actual assigned URL for verification. [Vercel Git import](https://vercel.com/docs/git/vercel-for-github)

## Verification Checklist

- [ ] Open the assigned HTTPS URL. Confirm the root redirect, direct `.html` pages, preserved query strings, and successful CSS, script, and image requests.
- [ ] Open trailers on the hosted origin and check playback, keyboard controls, and captions. Inspect browser network and console output.
- [ ] Complete a booking with fictional data in one tab. Verify the fare totals, reference, receipt, reload restoration, direct Payment recovery, and local-only subscription.
- [ ] Use the real Download Receipt button. Save short and full bookings as A4 PDFs and verify margins, page count, wrapping, and absence of non-receipt content.
- [ ] Recheck the seven viewport widths, keyboard focus and traversal, and screen-reader announcements. Confirm expected public access to supporting files.
- [ ] Add the verified live URL to the README only after successful deployment, then request separate approval to commit or push that update.
