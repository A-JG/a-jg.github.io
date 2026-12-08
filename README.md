# Alexander Grigorovich Portfolio (`a-jg.github.io`)

Single-file, zero-build dark-mode portfolio for GitHub Pages (`https://a-jg.github.io/`).

## Highlights

- **Single dark mode defaulting to Mint Green (5 playable palettes):** Mint (default), Ember, Cobalt, Plum, and Sandstone (clickable header swatches or keys `1` to `5`, persisted in `localStorage` under `ag-palette-v2`).
- **Directional searchlight & optical cast shadows:** A smooth pointer-tracked radial light beam illuminates the dark canvas behind the typography and casts realistic directional umbra/penumbra text shadows away from the light source (with static hero fallback on touch and `prefers-reduced-motion`).
- **Floating momentum wheel-scroll:** Active scroll-wheel input smoothly ramps acceleration and decelerates with viscous inertia once input stops, while preserving native scrollbar, touch, keyboard, and `prefers-reduced-motion` accessibility.
- **Concise builder structure:** Headline of technologies built, product theses (Actual Factual, First Mate, Mokosh, SHMEDLY), and direct X, LinkedIn, GitHub, and Email links.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
