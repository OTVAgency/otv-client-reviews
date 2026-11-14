---
name: otv-client-review-page
description: Create and publish OTV Agency client-facing creative review pages using the agency master template, selected deliverables, and a no-login client link. Use for design, branding, website or media feedback handoffs; not internal project-cost reports.
---

# OTV client review page

Deliver a polished page the client can open directly, with the correct work, version, download links and a clear way to give feedback. Keep the agency presentation in OTV colors and the client's actual artwork unchanged unless edits are requested.

## Establish the review

Use the current project and working.md, selected artwork, existing review page and task tracker. Preserve exact client/brand spelling, scope and established choices. Confirm missing decisions only when they affect the result. Do not rebuild an already approved layout without reason.

Inspect the relevant existing GitHub review implementation before choosing a home. Agency starting point: `https://github.com/OTVAgency/otv-client-reviews`. Keep each client's files in its own route. Never add unrelated clients to another client's repository or publish an internal client directory.

## Build from the master

The bundled [template](assets/template/index.html) retains the approved review layout: introduction, direction brief, numbered concepts, optional featured treatment/download, and feedback. Adapt sections to the actual work; do not invent concepts to fill slots.

Read [content-and-brand.md](references/content-and-brand.md) for OTV colors, configuration fields and feedback behavior. Populate a project-specific JSON file outside the reusable skill and copy only selected client-facing assets into that project's asset folder.

Generate a standalone page using Python's standard library:

```sh
python3 scripts/build_review.py /absolute/path/review.json /absolute/path/site-output
```

Run from the skill directory, or use the script's absolute path. Existing nonempty output requires `--overwrite` after inspection. The builder updates named files without deleting old ones; inspect retained assets before deploying. Use a new folder when changing clients. No install step or third-party dependency is needed.

The default feedback flow prepares an email to the confirmed agency recipient, with the selected direction and notes. It must say that the visitor sends it in their email app; clipboard copying is a fallback. This does not store feedback or confer approval. If a persistent review system is requested, connect the authorized service and verify saved submissions; never present local-only form state as received feedback.

## Publish an accessible client link

Read [github-pages.md](references/github-pages.md) when publishing on GitHub. For normal approved client review material, prefer the existing agency GitHub Pages setup and a stable client route. Clients should not need ChatGPT, GitHub, or an agency account merely to view the work or download public review assets.

A no-login public URL is public, even with `noindex`. Include only publication-authorized review content. Keep credentials, private working notes, pricing ledgers, source recordings and unrelated client records out of the public repository. If confidential material requires access control, resolve that requirement and choose suitable guest access rather than silently making it public or forcing an unsuitable ChatGPT gate.

Treat publishing and messaging separately. A request for a link to send does not authorize sending an email or other client message. Before sending, obtain the user’s explicit approval of the specific message and recipient. Preparing or publishing a review page does not grant permission to notify the client. Never put this client's name, assets, email, financial terms or review notes into the generic skill defaults.

## Verify and hand off

- Run the repository's available checks and the builder. Check exact spelling, current versions, asset references and intended downloads.
- Inspect desktop and phone layouts, image enlargement, selection, and email/copy feedback. Test without sending client notifications.
- Confirm the hosted page and every linked review asset are readable without cookies or authorization. A logged-in owner preview is not proof of client access.
- Keep the review URL stable across revisions. Approval belongs to the reviewed version and does not automatically carry forward.
- Update working.md and the existing task when authorized. Return the client URL first, repository/template links when relevant, actual access-test results, and any remaining feedback or meeting decisions.
