# Diamond Cinema — Pre-Deployment Content and Privacy Review

Reviewed 2 December 2026. This review changed only this report. The site, media, citations document, and Git history were left as they were.

## Decision Summary

- **Trailers.** Fifteen of sixteen trailers started playing in YouTube's embedded player in a local Chrome test. The official TOHO upload for **Godzilla Minus Zero** returned **error 150**, which YouTube defines as the video owner disallowing embedded playback. Use an approved Watch on YouTube fallback or a verified embeddable rights-holder upload for this title.
- **Images.** The citations identify likely sources for most images. They do not establish publication rights. Verify the licenses or permissions for the 16 poster designs and both third-party backgrounds, including retained copies and derivatives, before hosting them publicly.
- **Privacy.** Source comments expose student identifiers and the citations document includes author metadata. Confirm how to handle the footer contacts and publicly served supporting files before publishing.
- **PDF.** Chrome saved both test receipts as readable single-page A4 PDFs. All 48 seat IDs appeared in the full receipt. No PDF code change is indicated by these tests.

## YouTube Trailers

The site uses the documented YouTube iframe player at `https://www.youtube.com/embed/VIDEO_ID`. All 16 IDs match the citations document. YouTube's public oEmbed endpoint returned HTTP 200 and uploader metadata for each ID. A separate loopback-origin Chrome test using YouTube's IFrame Player API recorded `PLAYING` or an error for each exact ID. The test used 400 × 225 players, so it establishes playback under those conditions and does not establish full playback, caption coverage, identical results in every region, or final hosted behavior. The Godzilla result shows why oEmbed success alone is insufficient. [YouTube embedded player documentation](https://developers.google.com/youtube/player_parameters) · [YouTube player error codes](https://developers.google.com/youtube/iframe_api_reference#onError)

| Movie | YouTube video ID | Uploader reported by YouTube | Browser result |
| --- | --- | --- | --- |
| Pacific Rim | [5guMumPFBag](https://www.youtube.com/watch?v=5guMumPFBag) | Warner Bros. | Started playing |
| Avengers: Endgame | [TcMBFSGVi1c](https://www.youtube.com/watch?v=TcMBFSGVi1c) | Marvel Entertainment | Started playing |
| Home Alone | [jEDaVHmw7r4](https://www.youtube.com/watch?v=jEDaVHmw7r4) | Rotten Tomatoes Classic Trailers | Started playing |
| Turbo | [VlRtm8Gh9PQ](https://www.youtube.com/watch?v=VlRtm8Gh9PQ) | 20th Century Studios | Started playing |
| The Hows of Us | [9C5w28q6JgA](https://www.youtube.com/watch?v=9C5w28q6JgA) | ABS-CBN Star Cinema | Started playing |
| Project Hail Mary | [m08TxIsFTRI](https://www.youtube.com/watch?v=m08TxIsFTRI) | Amazon MGM Studios | Started playing |
| The Odyssey | [Mzw2ttJD2qQ](https://www.youtube.com/watch?v=Mzw2ttJD2qQ) | Universal Pictures | Started playing |
| Sinners | [bKGxHflevuk](https://www.youtube.com/watch?v=bKGxHflevuk) | Warner Bros. | Started playing |
| Avatar: Fire and Ash | [nb_fFj_0rq8](https://www.youtube.com/watch?v=nb_fFj_0rq8) | Avatar | Started playing |
| Michael | [AuYmKbtnmEA](https://www.youtube.com/watch?v=AuYmKbtnmEA) | Universal Pictures | Started playing |
| The Dark Knight | [EXeTwQWrcwY](https://www.youtube.com/watch?v=EXeTwQWrcwY) | Rotten Tomatoes Classic Trailers | Started playing |
| Coach Carter | [d_GleoanbPE](https://www.youtube.com/watch?v=d_GleoanbPE) | Rotten Tomatoes Classic Trailers | Started playing |
| Oppenheimer | [bK6ldnjE3Y0](https://www.youtube.com/watch?v=bK6ldnjE3Y0) | Universal Pictures | Started playing |
| Obsession | [gMC8kkwbIQQ](https://www.youtube.com/watch?v=gMC8kkwbIQQ) | Blumhouse | Started playing |
| Interstellar | [zSWdZVtXT7E](https://www.youtube.com/watch?v=zSWdZVtXT7E) | Warner Bros. UK & Ireland | Started playing |
| Godzilla Minus Zero | [kw0YhiqOPFg](https://www.youtube.com/watch?v=kw0YhiqOPFg) | GODZILLA OFFICIAL by TOHO | **Embed blocked, error 150** |

The uploader names point to studios, film brands, or Fandango's trailer network. No upload was identified as an obvious personal reupload. Home Alone, The Dark Knight, and Coach Carter are distributor-network uploads. Their playback is verified, while rights agreements for the individual uploads were not available for inspection. There is no evidence-based reason to replace the 15 working embeds during this review. Keep the YouTube-hosted player and recheck on the eventual hosting origin because uploader settings and regional availability can change. [Fandango's description of its Movieclips network](https://www.fandango.com/about-us) · [YouTube embedding controls and age restrictions](https://support.google.com/youtube/answer/171780)

One mobile follow-up remains. At 320 px, the Preview CSS gives the 16:9 player about 256 × 144 CSS px, below YouTube's documented 200 px minimum player height. The loopback playback test used a larger player. Verify real controls and playback on a narrow hosted page before deciding whether a mobile fallback or sizing adjustment is needed. [YouTube player size requirements](https://developers.google.com/youtube/player_parameters)

## Image Inventory and Publication Decisions

Every image reference found in HTML, CSS, and the Booking catalog is covered below. The site references 19 image files. Five more originals are retained in `images/` and have no active runtime reference. Availability on a retailer, IMDb, or another source page establishes provenance at most. A purchase of a physical poster does not document digital publication permission. Optimized copies carry the same clearance question as their source files.

| Asset in `images/` | Citation match | Classification and decision |
| --- | --- | --- |
| `LOGO.png` | Diamond Cinema logo, described as generated with ChatGPT | **Original project asset, as documented.** Confirm the provenance if the logo incorporated any external input or trademark. |
| `background-cinema-optimized.jpg` and retained `background-cinema.png` | Adobe Stock theater-exterior search page | **License verification required.** Find the exact asset ID and acquisition record covering the site and derivative. |
| `seatsbackground-optimized.jpg` and retained `seatsbackground.png` | Leadcom Seating article about cinema capacity | **License verification required.** Identify the photographer or rights holder and confirm permission for reuse. |
| `pacific-rim-optimized.jpg` and retained `pacific rim.jpg` | Amazon Pacific Rim poster listing | **License verification required.** |
| `home-alone-optimized.jpg` and retained `home-alone.jpg` | Amazon Home Alone poster listing | **License verification required.** |
| `turbo-optimized.jpg` and retained `turbo.jpg` | IMDb title entry | **License verification required.** |
| `endgame.jpeg` | MoviePosters.com listing | **License verification required.** |
| `howsofus.jpg` | IMDb title entry | **License verification required.** |
| `project-hail-mary.jpeg` | IMDb overview only, with no poster source listed | **License verification required.** Identify the exact source first. |
| `odyssey.jpeg` | IMDb title entry | **License verification required.** |
| `sinners.jpeg` | IMDb title entry | **License verification required.** |
| `avatar.jpeg` | IMDb title entry | **License verification required.** |
| `michael-jack.jpeg` | IMDb title entry | **License verification required.** |
| `dark-knight-batman.jpeg` | IMDb title entry | **License verification required.** |
| `coach-carter.jpeg` | IMDb title entry | **License verification required.** |
| `oppenheimer.jpeg` | IMDb title entry | **License verification required.** |
| `obsession.jpeg` | IMDb title entry | **License verification required.** |
| `interstellar.jpeg` | IMDb title entry | **License verification required.** |
| `godzilla.jpeg` | IMDb title entry | **License verification required.** |

No third-party image was classified as licensed or permission-confirmed from the materials supplied. The reviews background citation points to Union Films, but the live review section uses a CSS gradient and no Union Films asset was found in runtime references. The citations match asset names and titles, with no independent image fingerprint comparison. Review the approval for each original and derivative that would be served. For assets without clearance, approve a specific exclusion or a licensed substitute before publication. [Adobe Stock license information](https://stock.adobe.com/license-terms)

## Personal Information and Public Files

| Finding | Proposed action, pending approval |
| --- | --- |
| Coursework comments in `html/index.html`, `html/product.html`, `html/subscribe.html`, and `css/subscribe.css` include a name and student ID alongside course information. | Remove the student ID and incidental course metadata from those comments. Keep the academic context in the README. Keep public attribution where intended. |
| The core properties of `Citations.docx` include populated author and last-editor fields. | Preserve the citations. Sanitize Office metadata in any public copy or exclude that copy from the hosted output if it should stay in the repository only. |
| All six footers show an email address and Qatar telephone number. The homepage contains attributed customer reviews. | Confirm that the contact details and review identities are fictional or approved for public display. Remove or change only entries that lack approval. Ownership and consent could not be established from the files. |
| Git history contains non-noreply author email metadata. Older versions can retain student identifiers. | Decide whether that exposure is acceptable. Using a GitHub-provided noreply address for future commits is reversible. Any history rewrite requires a separate decision. |
| Deploying repository-root output may expose citations, internal reports, and unused originals by direct URL. | Confirm which supporting files should be served. Where appropriate, exclude them from the hosted output while preserving the repository copies. Check actual hosted access before announcing the URL. |

The report omits the identifier and author-email values. The reviewed application still has no active university form endpoint or debug logging, and the subscription form maintains its local-only controls. The Batch 7 credential-pattern scan found no matches in current tracked text. That scan did not establish that the full Git history is free of sensitive information.

## PDF Receipt Verification

Used Google Chrome Headless Shell 158.0.8127.88, a real Chromium browser engine with native print-to-PDF rendering. A temporary loopback fixture seeded synthetic Booking and confirmation snapshots and served the actual Payment HTML, JavaScript, and print CSS. No project files or payment data were changed. Text and page bounds were inspected with PDFKit, and both rendered pages were visually reviewed. [Chrome headless print documentation](https://developer.chrome.com/docs/automation-and-testing/headless-cli)

| Check | Short receipt | Full 48-seat receipt |
| --- | --- | --- |
| PDF pages | 1 | 1 |
| Media box | 594.96 × 841.92 pt, A4 | 594.96 × 841.92 pt, A4 |
| Seat IDs and total | A1 and E1, 110 QAR | All 48, A1 through F8, 2,480 QAR |
| Margins and wrapping | Text inside the 15 mm page margins; no clipping | All IDs extractable and visibly wrapped; text inside the margins with no clipping |
| Readability and excluded content | Readable reference, screening, and totals. No header, navigation, checkout form, footer text, or download control printed. | Same result, with the long seat list on the same page. |

The Chrome export resolves the A4 output question from Batch 7. The operating-system print dialog, Safari and mobile saving, and PDF accessibility tagging remain unverified. The earlier checkout browser test verified that the actual button calls `window.print()`. This review exercised the browser print renderer directly and did not open the native dialog.

## Approval Requested

Approve the specific privacy edits you want and choose whether to add the direct YouTube fallback for Godzilla or provide a replacement video for verification. Supply licensing or permission evidence for the posters and backgrounds, or approve clearly identified exclusions or substitutes. These content decisions are separate from approval to publish. No image, trailer, source comment, or document metadata was modified, and there was no commit, push, or deployment.

## Approved Follow-up

Removed the student ID from the four current source comments. Added a direct Watch the trailer on YouTube link for Godzilla Minus Zero, using the same official TOHO upload and leaving Booking available. The other 15 trailer sources remain unchanged. These changes do not remove details from Git history or alter Office metadata. Image licenses and footer contact approval remain open. Nothing has been committed, pushed, or deployed.
