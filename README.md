# Alexander Grigorovich Portfolio (`a-jg.github.io`)

Single-file, zero-build static portfolio built on [ui-sdk](https://ui-sdk.dev) web components (`web.js` + `web.css`) for GitHub Pages.

## Local preview

Browsers only execute ES module scripts over HTTP (not raw `file://`). Run a local server from the repo root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Structure

- `index.html`: Complete single-file site (HTML + `<style>` starting with `@layer ui-sdk;` + inline `<script type="module">`):
  - **Workbench bar:** `ui-dialog` + `ui-command` (`Cmd/Ctrl+K` palette), `ui-segmented-control` theme switch (`ui-preferences`), `ui-toast-region`
  - **Hero:** Editorial header + interactive `ui-segmented-control` Audience Lens (`All` / `Engineering Leaders` / `Operations Leaders`)
  - **Execution trace:** Expandable `ui-waterfall` inside `ui-scroll-area` tracing the dual-verifier invoice/permit pipeline (illustrative timing + verified metrics)
  - **Proof bench:** `ui-tabs`, `ui-meter`, and `ui-segmented-control` (87-test proposal model economics, 3-stage RAG evolution, measured receipts)
  - **Systems explorer:** `ui-tree` + `ui-hover-card` dossiers for Actual Factual, First Mate, and anonymized commercial construction operations AI systems
  - **Walkthroughs:** `ui-drawer` tracking walkthrough recordings
  - **Background arc:** Keyboard-navigable `ui-timeline` + `ui-collapsible`
- `assets/favicon.svg`: Site icon.
- `assets/og-image.png`: Open Graph social preview card (1200x627).
- `.nojekyll`: Serves files directly on GitHub Pages without Jekyll processing.

## Deployment

Hosted on GitHub Pages from the `main` branch root of `A-JG/a-jg.github.io` at `https://a-jg.github.io/`.
