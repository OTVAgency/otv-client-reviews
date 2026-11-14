# Content and brand

## OTV palette

Canonical source observed November 14, 2026: OTV Agency Brand Guide — Slate Lagoon B, approved November 8, 2026. Drive document `1NpIE5XCk6MF3vqVyi_tHFoZfLXx7nm6piRc1dU553jw`. Verify if the user supplies a newer guide.

| Role | Color |
|---|---|
| Light canvas | #f5f2ec |
| Light secondary surface | #ebe7df |
| Panel / subtle divider | #ddd8cf |
| Body | #1a1a18 |
| Secondary text | #3a4750 |
| Headings | #15535e |
| Light links / CTA fill / focus | #135a66 |
| Dark band | #111d24 |
| Text on dark | #f5f2ec |
| Secondary on dark | #b4c2c8 |
| Links / focus on dark | #6fd0df |
| Accent on dark | #3fbfd2 |

Bright cyan is an accent on dark backgrounds, not text on cream. Do not copy Third Layer's copper/olive interface palette into OTV review pages. Preserve client artwork colors independently of the surrounding agency interface.

Display font: Instrument Serif, with Georgia / Times New Roman fallback. Body: DM Sans, with system sans / Arial fallback. The dependency-free template uses local fallback fonts. If approved brand font assets are available, use them without adding a package dependency. Do not redraw or recolor OTV logos; source approved files if a logo is needed.

## Review JSON fields

All strings are plain text and HTML-escaped. Heading arrays become lines; the last hero/feedback line receives italic emphasis. Asset references are filenames under `asset_dir`, which is relative to the configuration file. The builder only copies referenced files.

Required fields:
- `brand`, `reviewer`, `round`, `recipient` (agency feedback email), `description`, `status`.
- `asset_dir`, `hero_image`, `hero_alt`, `hero_caption`.
- `hero_title` (array), `intro`, `hero_copy`.
- `direction_title`, `direction_copy`, `direction_rule`.
- `explore_title` (array), `compare_copy`.
- `concepts`: one or more objects with unique `title`, `image`, `alt`, `description`.
- `feedback_title` (array), `feedback_copy`.

Optional:
- `board`: filename for a combined review-board download.
- `feature`: object with `nav`, `eyebrow`, `title` (array), `image`, `alt`, `copy`, `note`, `download`, `download_label`. Omit for work without a featured alternate treatment.

A complete configuration example is maintained with the relevant client in the owning repository, not copied into generic defaults. Use actual project decisions to supply the fields. Do not treat missing assets as permission to invent or regenerate them.

## Feedback

The page sends no background requests and keeps no approval database. Its button opens a mail draft with brand, round, direction, keep/change notes and call notes. The visitor must send that email. Copy feedback supports visitors without a configured email app. Do not claim approval or notification based on a button click.

For video, document or website reviews, adapt preview controls and capture the applicable version/time/page context. Reuse a proven authorized backend if persistent review is requested; do not copy another client's access keys or response records.
