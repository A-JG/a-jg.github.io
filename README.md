# Alexander Grigorovich Portfolio (`a-jg.github.io`)

Single-file, zero-build dark-mode portfolio for GitHub Pages (`https://a-jg.github.io/`).

## Highlights

- **Dark mode:** Single dark mode with Mint Green accents. Clean, understated typography with zero light/dark toggle, zero palette selector clutter, and zero decorative helper tooltips.
- **Products first:** Products first, then technologies and methods. Opens with Actual Factual, First Mate, Mokosh, and SHMEDLEY (each with interactive state and feature-interaction architecture diagrams plus sanitized synthetic screenshots), followed by the technologies and methods used across them.
- **Searchlight:** Directional searchlight and optical cast shadows. Pointer-tracked radial light pool illuminating the dark canvas behind text and casting directional umbra/penumbra text shadows away from the light source (with static fallback on touch and `prefers-reduced-motion`).
- **Floating momentum wheel-scroll:** Smoothly accelerates on active scroll-wheel input and decelerates with viscous inertia once input stops, preserving native scrollbar, touch, keyboard, and reduced-motion accessibility.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
