# Batch 3 — Booking and Payment Accessibility

## Executive Summary

The seat map now exposes each seat's identity, fare, and selected state. A check mark shows selection visually, and a short live message reports the seat count and total. Booking and Payment place validation errors next to the relevant controls and move focus to the first issue. The existing confirmation and print flow stays in place.

## Files Modified

| File | Relevant changes |
| --- | --- |
| `html/booking.html` | Added screening and seat error text, a focusable seat-selection heading, and a polite status region. |
| `js/booking.js` | Updated seat creation and click handling, `updateBookingSummary()`, and validation feedback in `validateBooking()`. |
| `css/booking.css` | Added the selection mark, inset seat focus styling, error styles, and visually hidden status. Adjusted premium and unselected hover colors. |
| `html/payment.html` | Added field-specific error text and associated it with the four card inputs alongside the existing demo notice. |
| `js/payment.js` | Added `showPaymentError()` and `clearPaymentError()` to present existing custom validation failures. |
| `css/payment.css` | Styled field errors and darkened the booking reference for readability on white. |
| `docs/batch-reports/batch-03-booking-payment-accessibility.md` | Recorded Batch 3 changes, tests, limitations, and proposed commit message. |

## Changes Applied

- **Seat selection.** The numeric button text previously gave every row the same accessible names, and selection was conveyed visually by color. Each native button now exposes a name such as “Seat A1, Regular, 45 QAR” and `aria-pressed` reflects the existing selected-seat array. Selected buttons retain their gold fill and add a check mark. The inset focus treatment keeps the focus indicator inside the button bounds near the seat scroller. Premium seat text contrast increased to **5.03:1**, and unselected hover text measures **7.21:1**.
- **Booking summary.** A polite live region announces the seat count and total after seat changes. Branch, date, and time still update the visible summary. Native controls already expose these values, so changing one does not repeat the summary.
- **Booking errors.** Missing required values and a date below the allowed minimum use the browser's validation message in a persistent inline region linked to the first invalid control. Invalid and past showtimes use the same region. A missing seat selection displays a message next to the section heading and moves focus there. Editing the related screening value or selecting a seat clears its feedback.
- **Payment errors.** Required payment method and field checks still use native validation. Custom failures for name, card number, expiry, and CVV now show associated inline messages and move focus to the relevant field. Editing the field clears its error. Changing card brand also clears stale card-number feedback. All card formatters and acceptance rules are preserved.
- **Confirmation and receipt.** Batch 2 already focused the confirmation heading after interactive submission. The receipt has a heading and a logical reading order with the reference, screening, seats, method, and total. The reference now has **6.73:1** contrast against the white receipt. Reload restoration keeps normal browser focus.

## Preserved Functionality

- Six rows of eight seats, the existing seat IDs and selection order, regular fares at 45 QAR, premium fares at 65 QAR, and the existing calculations.
- The Booking-to-Payment handoff and the `bookingData` and `confirmedBooking` session storage formats.
- Visa, Mastercard, and American Express, including the existing input formatting and demo validation rules.
- Receipt-only confirmation, visible header and footer, the Download Receipt button, and the existing `window.print()` and A4 print styles.
- Existing desktop layout and seat dimensions. Batch 1 and Batch 2 changes outside Booking and Payment were preserved.

## Test Results

| Result | Check |
| --- | --- |
| Passed | Local WebKit DOM test verified all 48 buttons and their names, select and deselect behavior, all-seat counts and **2,480 QAR** total, **110 QAR** for A1 plus E1, the selected marker's computed styles, and the concise live-region text. |
| Passed | WebKit verified branch, date and showtime summary values, error text and focus for missing screening fields, a past date, unsupported showtime, and no seats. |
| Passed | WebKit verified the real session storage handoff, presence of all three radio options, native required checks, card formatting, custom error text and focus for all four card fields, and an American Express demo confirmation. |
| Passed | WebKit verified the initial confirmation focus, receipt contents, visibility of the header, footer and receipt button, and reload restoration without refocusing. The receipt button called a test stub for `window.print()`. |
| Passed | JavaScriptCore syntax checks, HTML ID and label-reference checks, CSS contrast calculations, and `git diff --check`. |
| Unverified | Physical Tab, Shift+Tab, Enter and Space input, actual screen-reader output, cross-browser visual comparison, and browser-generated PDF output. The WebKit test activated native controls programmatically. |

The initial sandboxed WebKit run timed out. The approved local run passed. No functional test failures remained.

## Remaining Issues

The existing mobile seat grid and broader responsive layout remain for Batch 4. Manual keyboard and screen-reader checks are needed to confirm how announcements and focus appear in real use. Browser-generated PDFs may have different reading order or lack accessibility tags even when the receipt's HTML is semantic. Actual PDF output and tagging were outside the verified print-callback test.

## Proposed Git Commit Message

```text
Batch 3: Improve booking and payment accessibility

Changes
- Give cinema seats descriptive names, pressed states, visible
  selection marks, and inset keyboard focus indicators.
- Announce seat counts and totals and link booking and payment
  errors to the controls that need correction.
- Improve premium seat and receipt reference contrast while
  preserving fares, confirmation, session storage, and printing.
- Document the implementation and verification results.
```

## Modification Assessment

Each change addresses a seat label, selection cue, focus, contrast, or error-feedback issue. The shared focus styles, payment confirmation focus and restoration, price calculations, storage calls, and print implementation already served their purpose and stayed in place. The report is the only added file.
