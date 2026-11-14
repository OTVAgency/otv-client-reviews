# OTV client reviews

Agency master template and reusable skill for polished client review pages that open without a ChatGPT or GitHub login.

- **Skill and workflow:** [otv-client-review-page](skills/otv-client-review-page/SKILL.md)
- **Master template:** [HTML, CSS and JavaScript](skills/otv-client-review-page/assets/template/)
- **Brand and configuration:** [Content guide](skills/otv-client-review-page/references/content-and-brand.md)
- **Publishing:** [GitHub Pages guide](skills/otv-client-review-page/references/github-pages.md)

Build a selected review from the repository root:

```sh
python3 skills/otv-client-review-page/scripts/build_review.py reviews/mileage-stones.json docs/mileage-stones
```

Use `--overwrite` only after inspecting an existing output folder. The builder never deletes retained assets. Python standard library only; no packages to install. Preview `docs/` with any static web server. GitHub Pages serves `main:/docs`.

The master uses OTV's approved Slate Lagoon palette. Client artwork stays in its original colors. Feedback opens an email draft; it is not stored or submitted until the visitor sends it. Persistent review integrations require their own verified backend.

Only publication-authorized review content belongs in this public repository. Do not commit internal notes, credentials or private client records. Brand artwork remains the property of its respective owner.
