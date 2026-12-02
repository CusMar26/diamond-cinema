# Diamond Cinema — Protected Vercel Deployment Preparation

Reviewed 2 December 2026 on `asset-licensing-review`.

## A. Executive Summary

The current worktree passed the local website, checkout, and receipt checks. It is ready for documentation review and a local commit. Hosting is pending verification of Vercel Authentication with All Deployments, approval of the exact deployment revision, and decisions about copyright and privacy. No project, URL, or authenticated Vercel connection was available to verify. No Vercel account settings were changed.

The active branch and `main` both point to the last committed baseline, `d1e200e`. The latest local tests ran against the current uncommitted worktree, including the licensed auditorium photo, Godzilla watch link, student ID cleanup, and duplicate deletions. The tested worktree is not an exact committed revision yet.

## B. Documentation Review

The existing README identified the academic origin, cinema disclaimer, YouTube embeds, and simulated payment. The acknowledgement now describes the noncommercial portfolio, unaffiliated studios and distributors, third-party artwork and trade marks, YouTube hosting, and the absence of real tickets or payments. It states that some image permissions are unverified.

The asset register remains authoritative. Five explicitly deleted unoptimized copies were removed from its current inventory. Their sources remain available in the historical inventory and their derivative rows still record provenance. The current register matches all 20 image files in the worktree. The historical reports and `Citations.docx` were preserved.

## C. Files Modified

| File | This preparation's change |
| --- | --- |
| `README.md` | Clarified copyright, ownership, affiliation, and simulation disclosures. |
| `docs/ASSET-LICENSES.md` | Reconciled the current inventory and derivation notes after the earlier duplicate deletions. Preserved every unresolved permission finding. |
| `docs/batch-reports/vercel-protected-deployment.md` | Recorded routing, protection and sharing instructions, test results, and deployment gates. |

The working tree also contains earlier changes. `README.md` already had a historical-citations link update. `docs/ASSET-LICENSES.md` is an untracked file from the prior asset and poster research phases. The other existing changes are the auditorium image and its CSS reference, the student ID removals, the Godzilla fallback, the five image deletions, and the three earlier reports. The user directed the ID/fallback edits and duplicate deletion. Prior research, assets, and implementation edits have not all been approved for a commit or deployment. Review each separately. Staging the complete register would include earlier work. No project source, active poster, layout, or routing configuration was changed during this preparation.

## D. Vercel Configuration

The existing `vercel.json` is sufficient for routing. Its temporary redirect sends `/` to `/html/index.html`, so the browser resolves current relative links under `/html/`. The six HTML pages and their CSS, JavaScript, and image folders stay in place.

| Setting | Value |
| --- | --- |
| Plan and framework | Hobby, **Other** |
| Root directory | Repository root |
| Build command | Skip build. Enable the override and leave the field empty. |
| Install command | Default. There is no dependency manifest. |
| Output directory | `.` |
| Clean URLs | Off. Preserve explicit `.html` routes. |
| Source revision | Proposed branch `asset-licensing-review`. Exact deployment SHA pending an approved commit containing the desired asset, privacy, and documentation work. |
| Origin | Use one HTTPS hostname and one browser tab for Booking and Payment, which use same-origin session storage. |

Source may be supplied through an explicitly approved path after reviewing GitHub exposure. If using Git integration, verify the commit selected for deployment and the production branch before allowing automatic deploys. Do not import or deploy the public repo's current `main` as a substitute for the uncommitted branch work. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build) · [Vercel routing configuration](https://vercel.com/docs/project-configuration/vercel-json) · [GitHub integration behavior](https://vercel.com/docs/git/vercel-for-github)

## E. Access Protection

| Required setting | Verified status |
| --- | --- |
| Method | Vercel Authentication is available with this scope on Hobby. Project setting unverified. |
| Scope | All Deployments covers all production and preview URLs. Project setting unverified. |
| Public exceptions | None required. No project list was available to verify. |
| Other access | Review existing sharing, automation bypass, and allowlists. Only explicitly intended access should remain. |
| Dashboard/API access | No authenticated Vercel tool, local project binding, or configured Vercel token was available. |

The owner must confirm the following before deployment. For a new project whose import flow immediately deploys, go to the target Hobby scope's **Settings → Deployment Protection** first and set the default for new projects to **Vercel Authentication → All Deployments**. Save and verify that the new project will inherit the default before importing code. If the default cannot be verified, stop before submitting the import. For an existing target project, open **Project → Security → Deployment Protection**, or **Project → Settings → Deployment Protection** depending on the dashboard navigation. Enable **Vercel Authentication**, choose **All Deployments**, save, and reopen the page to verify the setting. Confirm **Deployment Protection Exceptions** has no entries that allow public access. Review **Access** and any bypass or allowlist entries, and remove or revoke unintended access before release. Standard Protection leaves production domains open. [Vercel's Hobby protection announcement](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan) · [Deployment Protection settings](https://vercel.com/docs/deployment-protection)

Ask the owner for confirmation of the saved scope, authentication method, and exceptions, or a screenshot without secrets. Obtain separate authorization for the exact branch and commit before any deployment. After deployment, test authenticated owner access, then open the ordinary production and preview URLs in a fresh signed-out session without a share token. Verify they gate `/`, a nested HTML page, a stylesheet, and at least one direct poster URL. Test the approved shareable link in a separate signed-out session. Share only after those checks succeed.

### Shareable access

In the protected project, open **Deployments → chosen preview deployment → Share**, then select **Anyone with the link** and copy the generated access URL. Recipients open the generated URL in a browser. Anyone who obtains the link, including through forwarding, may gain access. Keep it out of the public README and issue comments. The ordinary URL should continue to require authorization in a fresh browser session. Vercel currently documents a Hobby limit of one shareable link in total per account. To revoke it, return to **Share** and change the selection to **Only people with access**. Remove any individual recipients separately if their access should also end. [Vercel Shareable Links](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links)

## F. GitHub Visibility

GitHub repository metadata confirms `CusMar26/diamond-cinema` is **public**. Vercel Authentication does not restrict GitHub files, raw URLs, earlier commits, or copies already made. The student ID was removed from the four current working files in the earlier approved edit. The published baseline and Git history can still contain it, as well as non-noreply author email metadata. `Citations.docx` contains author and last-editor properties, and footer contact details still need owner confirmation. GitHub visibility, history, Office metadata, and footer content were left alone. [Diamond Cinema on GitHub](https://github.com/CusMar26/diamond-cinema)

## G. Functional Testing

| Result | Current worktree check |
| --- | --- |
| Passed | Local HTTP returned all six pages and 50 unique same-origin references. The configured 307 redirect retained query strings, and direct HTML paths, images, scripts, and styles resolved after duplicate cleanup. |
| Passed | WebKit navigated from Movies through Pacific Rim Preview to Booking and verified 24 edge cases, the 48-seat map, past-screening validation, and mixed pricing and storage transfer. A1 and E1 totalled 110 QAR. |
| Passed | Valid demo payment produced the expected confirmation and receipt. Duplicate submission was guarded and refresh restored the confirmation. Subscribe stayed on the same page with a successful fictional submission and an empty form data payload. |
| Passed | WebKit tested page and receipt layouts at 320, 375, 430, 768, 1024, 1440, and 1920 px, at breakpoint neighbors, and at 200% page zoom. No page-level horizontal overflow was observed. |
| Passed | In the local Chrome IFrame Player harness, all 15 current embedded video IDs reached playback. Godzilla remains a direct watch link after the prior confirmed error 150. |
| Passed | The Download Receipt button invoked a print callback stub. Chromium's actual print renderer exported a short receipt and an all-48-seat receipt, each in one 594.96 × 841.92 pt A4 page. All expected seat IDs and values extracted within the print margins, with no navigation or form text in the output. |
| Unverified | Manual OS print-dialog interaction, physical mobile devices, other browser engines, hosted and regional trailer behavior, and real Vercel access controls. |

## H. Copyright Limitations

Seventeen active image permissions are unresolved, covering the 16 poster designs and the hero exterior. The unreferenced `seatsbackground-optimized.jpg` also remains on disk. The asset register distinguishes the project logo, the licensed featured photo, and unresolved third-party images. Acknowledgement and restricted Vercel access do not grant reproduction or distribution rights. The owner still needs to decide whether the intended hosting and sharing use is authorized for those works. Viewing through a token is restricted access, but a recipient can forward the token or copy the files they can view.

## I. Outstanding Issues

1. Approve the exact files and revision to be deployed. Preserve the distinction between a documentation commit, a GitHub push that could trigger a build, and permission to deploy.
2. Confirm the project's saved Vercel Authentication settings, **All Deployments** scope, and lack of public exceptions before publishing. No protected deployment URL is verified.
3. Decide what to do with unresolved image permissions, the public GitHub repository, historical identifiers, Office metadata, footer contacts, and unreferenced files exposed by repository-root output. Access protection cannot resolve these issues by itself.
4. After separate deployment approval, check the signed-in, signed-out, and shareable access cases before sharing the site.

## J. Proposed Git Commit Message

```text
Prepare Diamond Cinema documentation and protected Vercel hosting

Changes
- Clarify attribution, affiliation, and demo disclaimers in the README.
- Reconcile the current asset register with the approved duplicate cleanup.
- Document Vercel Hobby protection, sharing, and release verification.
```

No files were staged or committed, and no push, merge, repository visibility change, or deployment was performed.
