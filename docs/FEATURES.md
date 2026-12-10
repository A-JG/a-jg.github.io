# Site features

Status of each part of a-jg.github.io. Built means it works on this branch; planned means not started.

```mermaid
flowchart TD
  classDef built fill:#13211D,stroke:#4BE0B4,color:#EEF5F2
  classDef planned fill:#0D1613,stroke:#839B91,color:#B0C5BC,stroke-dasharray:4 3

  home["Home page: intro, product cards with state maps, technologies, connect<br/>built"]:::built
  cases["Case-study pages (work/*.html): First Mate, Actual Factual,<br/>spec-driven verification (two-reader pipeline method page kept off main, not deployed)<br/>built, draft copy pending voice pass and legal review"]:::built
  arch["Interactive architecture walk-throughs on case pages<br/>built"]:::built
  receipts["Verification receipts with gated / measured / field marks<br/>built"]:::built
  links["Home-page links into each case study<br/>built"]:::built
  scroll["Native scrolling: wheel, trackpad, touch, keyboard and scroll restoration on reload<br/>(one passive listener drives the progress bar, nav state and searchlight;<br/>reload-scroll regression test in tests/)<br/>built"]:::built
  tour["Mini-Alexander: 8-bit guide greets on page load, lives on the page<br/>(scroll away and he runs to catch up with Wait for me!), own flashlight,<br/>breaks off to comment on whatever the visitor's light lands on,<br/>his light is the same ambient glow as the mouse searchlight and lights the card;<br/>with nothing lit he guides<br/>the visitor on and shines down the page, no controls, Escape quiets him, reduced-motion safe<br/>built, draft copy pending voice pass"]:::built
  mokosh["Mokosh and SHMEDLEY case studies<br/>planned"]:::planned

  home --> links --> cases
  cases --> arch
  cases --> receipts
  home --> scroll
  home --> tour
  home -.-> mokosh
```
