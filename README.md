# ECT FAQ website

A lightweight, mobile-first static FAQ site. No build tools, framework, backend or database required.

## Files
- `index.html` — website interface, search, category filters and accordion answers.
- `faq.json` — editable FAQ content. Add new entries here; no interface code changes are needed.

## Run locally
Because the page loads `faq.json` with `fetch`, serve the folder through a local web server rather than opening `index.html` directly.

Python:
```bash
python -m http.server 8000
```
Then open http://localhost:8000

## Publish with GitHub Pages
1. Create a public GitHub repository named `ect-faq`.
2. Upload `index.html`, `faq.json` and this README to the repository root.
3. Open Settings → Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. The site will be available at `https://YOUR-USERNAME.github.io/ect-faq/` after deployment.

## Add a new FAQ
Add one object to `faq.json`:
```json
{
  "id": "misc-02",
  "category": "Miscellaneous",
  "question": "Your question here?",
  "answer": "The clinically reviewed answer here."
}
```
Use a unique `id`. Allowed categories are listed in `CATEGORY_ORDER` in `index.html`; a new category can be added there when needed. Keep answers short, plain-language and clinically reviewed before publishing.

## Updating during the workshop
1. Collect recurring questions.
2. Draft an answer and have the ECT clinical team approve it.
3. Add the approved question to `faq.json`.
4. Commit the change to GitHub. GitHub Pages will redeploy automatically.

## Clinical publishing note
The initial FAQ wording is an editable draft derived from the supplied ECT video script. Verify statistics, institutional figures, regulatory wording and clinical statements before public release. Do not use this site to provide individual medical advice.
