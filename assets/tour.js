// Mini-Alexander: an 8-bit guide who is already on the page when it loads and walks around on
// the page itself (scroll away and he runs to catch up), shines his own flashlight on things, and talks about whatever the
// visitor's searchlight lands on. No controls, no slides, no scroll hijacking.
// Escape quiets him for the rest of the visit. Reduced motion: he stands still and only answers.

// ---------------------------------------------------------------------------
// SCRIPT. DRAFT FOR ALEXANDER'S VOICE PASS. Edit any line freely.
// Each spot: where it is on the page, what he points at, and what he says.
//   welcome  said once when the page loads (hero only)
//   look     said when he wanders over on his own because the visitor scrolled there
//   hover    said when the visitor's light lands on it (he alternates if there are two)
//   closer   said once when the visitor reaches the end
//   WAIT_LINE   shouted when the visitor scrolls away and he runs to catch up
//   NUDGE_LINES said when he has covered what is on screen and shines his light further down
// ---------------------------------------------------------------------------
const SCRIPT = [
  {
    spot: "#intro", aim: "h1",
    welcome: "Hey, I'm Alexander. Point at any project here and I'll walk you through what it does and how I built it.",
    welcomeTouch: "Hey, I'm Alexander. Tap any project here and I'll walk you through what it does and how I built it.",
    hover: ["That's me. I build software around workflows that kept breaking on real jobs, then wire CI checks into the parts people depend on."],
  },
  {
    spot: "card:Actual Factual", aim: ".product-info",
    look: "Small roofing shops run whole projects off texts, clipboards, and the owner's memory. My co-founder and I are building Actual Factual so roof crews log photos and job notes on a phone while the office gets records ready to schedule and bill.",
    hover: [
      "A crew snaps site photos and drops in job notes from the roof. Back at the office, the job folder and receipts show up without anybody chasing texts.",
      "Every company's rows stay separated inside Postgres, tested across all 109 tables in CI. Uploaded invoices and receipts get checked against the original page before they touch billing.",
    ],
    link: { href: "work/actual-factual.html", label: "The full story" },
  },
  {
    spot: "card:First Mate", aim: ".product-info",
    look: "First Mate lets me drive coding agents through earbuds while walking around. Same approval gates I keep at a keyboard.",
    hover: [
      "My own PC turns my speech into text locally, and the agent reads the command back to me. Anything risky stops until I say yes out loud.",
      "Every pull request replays 180 test transcripts through the real dispatcher, wind-garbled ones included. That catches broken command parsing before I ever put earbuds in.",
    ],
    link: { href: "work/first-mate.html", label: "The full story" },
  },
  {
    spot: "card:Mokosh", aim: ".product-info",
    look: "Mokosh spreads agent work across the spare Linux PCs sitting in my house, with hard caps on which folders and tools each agent can touch.",
    hover: [
      "One-off cron scripts drop tasks and leave no trail. Mokosh runs jobs through a single lease queue modeled in Quint, and agents only inspect outside files inside a read-only sandbox. Private repo for now.",
    ],
  },
  {
    spot: "card:SHMEDLEY", aim: ".product-info",
    look: "I'm building SHMEDLEY with two partners as a hiring product built around short work samples. Candidates record a short mock task so teams see their thinking right away.",
    hover: [
      "Resume scanners bury good people over missing keywords. Here a candidate submits a short mock task on video, and their name stays hidden behind an alias until they pick who sees it.",
    ],
  },
  {
    spot: "#technologies", aim: ".section-title",
    look: "Below is the engineering side. Every piece here earned its spot because one of the four products broke without it.",
    hover: ["Every feature behavior gets an ID tied to an automated test. If code changes without its test passing, the build stops."],
    link: { href: "work/spec-driven-verification.html", label: "How that works" },
  },
  { spot: "tech:Formal Verification", hover: ["The worst sync bugs show up when two events collide in a weird sequence. I write the queue rules in Quint so the checker explores thousands of orderings, then run fast-check with random action streams against real SQLite."] },
  { spot: "tech:Multi-Tenant Postgres RLS", hover: ["One missed WHERE clause in app code can expose another company's rows. Putting row-level security directly inside Postgres enforces the boundary on every query, and a role-matrix test checks all six roles in CI."] },
  { spot: "tech:Dual-Verifier Doc Pipelines", hover: ["An LLM reading a scanned invoice will guess a number and sound sure about it. Two separate readers parse each file, Python checks every extracted figure against the source text, and mismatches go straight to a human queue."] },
  { spot: "tech:Hybrid RAG & MCP Servers", hover: ["Vector search misses exact SKU numbers and code citations, while keyword search misses plain-English phrasing. Combining BM25 and embeddings with section citations gives agents grounded lookups over MCP."] },
  { spot: "tech:Voice Agents & CI Evals", hover: ["Reading source code will not tell you how a voice loop handles background chatter or Whisper hallucinations. I log turn traces and replay 180 test transcripts on every commit so regressions surface in CI first."] },
  { spot: "tech:Offline Sync & Compute Routing", hover: ["Cell bars vanish on metal roofs and basements, so the phone app writes to SQLite first and drains the outbox once signal comes back. At home, Mokosh routes heavy jobs to whichever Linux machine has free RAM."] },
  {
    spot: "#connect", aim: ".section-title",
    closer: "That's the whole tour. What should we build together?",
    hover: ["Drop me a line if you want to compare notes on any of these systems or talk through a role."],
  },
];

const WAIT_LINE = "Wait for me!";

const NUDGE_LINES = [
  "More down below if you keep scrolling.",
  "Scroll down for the engineering stack behind these.",
];

// Pixel palette. Swap these to restyle the sprite.
const PALETTE = {
  hairLight: "#A78962", hair: "#8A6D4B", hairDark: "#634B32",
  skin: "#F2CBB6", skinShade: "#DFAF98", mouth: "#C98A7A",
  glasses: "#646B74", eyes: "#1C1F23",
  tee: "#ECEAE2", jacket: "#4A5740", jacketShade: "#2D3624",
  pants: "#2A3035", shoes: "#14181B",
  lanternFrame: "#B8913F", lanternLight: "#D9FFF1",
  rim: "rgba(150, 242, 214, 0.38)",
};

const KEY = {
  h: "hairLight", H: "hair", d: "hairDark", S: "skin", s: "skinShade", M: "mouth",
  G: "glasses", E: "eyes", W: "tee", J: "jacket", j: "jacketShade",
  P: "pants", B: "shoes", K: "lanternFrame", Y: "lanternLight",
};

// 20 x 24 frames. "." is empty.
const HEAD = [
  "....................",
  "......hhhhhh........",
  ".....hhhhhHHHh......",
  "....hhHHHHHHHHd.....",
  "....dHHHHHHHHHd.....",
  "....dSSSSSSSSSd.....",
  "....SSSSSSSSSSS.....",
  "....SGGGGGGGGGS.....",
  "...sSGSESGSESGSs....",
  "....SGGGGSGGGGS.....",
  "....SSSSSSSSSSS.....",
  "....sSSSMMMSSSs.....",
  ".....sSSSSSSSs......",
  "......ssSSSss.......",
];
const BODY_IDLE = [
  ".....JJWWWWWJJ......",
  "....JJJWWWWWJJJ.....",
  "...JJjJWWWWWJjJJ....",
  "...JJjJWWWWWJjJJ....",
  "...SJjJWWWWWJjJS....",
  "....JjJWWWWWJjJ.K...",
];
const BODY_POINT = [
  ".....JJWWWWWJJJJS...",
  "....JJJWWWWWJJJJ....",
  "...JJjJWWWWWJjJ.....",
  "...JJjJWWWWWJjJ.....",
  "...SJjJWWWWWJjJ.....",
  "....JjJWWWWWJjJ.....",
];
const LEGS_STAND = [
  ".....PPPPPPPP...KKK.",
  ".....PPP..PPP...KYK.",
  ".....PPP..PPP...KYK.",
  "....BBBB..BBBB..KKK.",
];
const LEGS_STRIDE = [
  ".....PPPPPPPP...KKK.",
  "....PPP....PPP..KYK.",
  "...PPP......PP..KYK.",
  "..BBB.......BBB.KKK.",
];
const LEGS_POINT = [
  ".....PPPPPPPP.......",
  ".....PPP..PPP.......",
  ".....PPP..PPP.......",
  "....BBBB..BBBB......",
];

function withLanternUp(rows) {
  const r = rows.map((row) => row.split(""));
  const put = (y, x, c) => { r[y][x] = c; };
  // lantern held up in the raised right hand
  [[9, 16, "K"], [9, 17, "K"], [9, 18, "K"], [10, 16, "K"], [10, 17, "Y"], [10, 18, "K"],
   [11, 16, "K"], [11, 17, "Y"], [11, 18, "K"], [12, 16, "K"], [12, 17, "K"], [12, 18, "K"],
   [13, 17, "S"]].forEach(([y, x, c]) => put(y, x, c));
  return r.map((row) => row.join(""));
}

const FRAMES = {
  idle: [...HEAD, ...BODY_IDLE, ...LEGS_STAND],
  walk1: [...HEAD, ...BODY_IDLE, ...LEGS_STRIDE],
  walk2: [...HEAD, ...BODY_IDLE, ...LEGS_STAND],
  point: withLanternUp([...HEAD, ...BODY_POINT, ...LEGS_POINT]),
};


const COLS = 20;
const ROWS = 24;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const touchOnly = window.matchMedia("(hover: none)");

function frameSvg(name, rows) {
  const filled = (x, y) => y >= 0 && y < ROWS && x >= 0 && x < COLS && rows[y][x] !== ".";
  let rects = "";
  // a one-pixel mint rim keeps the dark outfit readable on the dark page;
  // it traces the outside of the figure only, never the gaps inside it
  const span = rows.map((row) => [row.search(/[^.]/), row.length - 1 - [...row].reverse().join("").search(/[^.]/)]);
  const inside = (x, y) => y >= 0 && y < ROWS && span[y][0] >= 0 && x > span[y][0] && x < span[y][1];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (filled(x, y) || inside(x, y)) continue;
      if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PALETTE.rim}"/>`;
      }
    }
  }
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const c = rows[y][x];
      if (c === ".") continue;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PALETTE[KEY[c]]}"/>`;
    }
  }
  return `<g data-frame="${name}">${rects}</g>`;
}

function lanternCentre(rows) {
  let sx = 0, sy = 0, n = 0;
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === "Y") { sx += x + 0.5; sy += y + 0.5; n++; } }));
  return n ? { x: sx / n, y: sy / n } : { x: COLS / 2, y: ROWS / 2 };
}

function findByHeading(sel, name) {
  name = name.trim().toLowerCase();
  return [...document.querySelectorAll(sel)].find((c) => (c.querySelector("h3")?.textContent || "").trim().toLowerCase() === name) || null;
}

function resolveSpot(s) {
  if (s.spot.startsWith("card:")) return findByHeading("[data-product-card]", s.spot.slice(5));
  if (s.spot.startsWith("tech:")) return findByHeading(".tech-card", s.spot.slice(5));
  return document.querySelector(s.spot);
}

function build() {
  const spots = SCRIPT.map((s) => ({ ...s, el: resolveSpot(s), said: 0, turn: 0 })).filter((s) => s.el);
  if (!spots.length) return;
  spots.forEach((s) => { s.aimEl = (s.aim && s.el.querySelector(s.aim)) || s.el; });
  // Smaller things win: a tech card inside the technologies section is its own spot.
  const spotFor = (node) => {
    let best = null;
    for (const s of spots) if (s.el.contains(node) && (!best || best.el.contains(s.el))) best = s;
    return best;
  };

  // His light is the same ambient glow as the visitor's mouse searchlight (same gradients,
  // behind the text), on its own layer that glides to where he points. A small glow marks
  // the lantern in his hand.
  const amb = document.createElement("div");
  amb.className = "tour-ambient";
  amb.setAttribute("aria-hidden", "true");
  document.body.appendChild(amb);
  const beam = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  beam.setAttribute("class", "tour-beam");
  beam.setAttribute("aria-hidden", "true");
  beam.innerHTML = `<defs><radialGradient id="tour-glow-g"><stop offset="0" stop-color="#E8FFF7" stop-opacity="0.75"/><stop offset="1" stop-color="#4BE0B4" stop-opacity="0"/></radialGradient></defs><circle class="tour-glow" r="18" fill="url(#tour-glow-g)"/>`;
  document.body.appendChild(beam);
  const glow = beam.querySelector(".tour-glow");

  // He lives on the page itself (document coordinates), so scrolling can leave him behind.
  const guide = document.createElement("div");
  guide.className = "tour-guide";
  guide.setAttribute("aria-hidden", "true");
  guide.innerHTML = `<svg class="tour-sprite" viewBox="0 0 ${COLS} ${ROWS}" shape-rendering="crispEdges">${
    Object.entries(FRAMES).map(([n, rows]) => frameSvg(n, rows)).join("")}</svg>`;
  document.body.appendChild(guide);
  const sprite = guide.querySelector(".tour-sprite");
  const frames = Object.fromEntries([...sprite.querySelectorAll("[data-frame]")].map((g) => [g.dataset.frame, g]));
  const lantern = { idle: lanternCentre(FRAMES.idle), point: lanternCentre(FRAMES.point) };

  // What he says is announced politely to screen readers; the bubble itself is decoration.
  const bubble = document.createElement("div");
  bubble.className = "tour-bubble";
  bubble.innerHTML = `<p class="tour-text" aria-hidden="true"></p><a class="tour-link product-link" href="#" hidden></a>`;
  document.body.appendChild(bubble);
  const live = document.createElement("p");
  live.className = "tour-sr";
  live.setAttribute("role", "status");
  live.setAttribute("aria-live", "polite");
  document.body.appendChild(live);
  let liveTimer = 0;
  const announce = (text) => {
    window.clearTimeout(liveTimer);
    live.textContent = "";
    liveTimer = window.setTimeout(() => { live.textContent = text; }, 60);
  };
  const textEl = bubble.querySelector(".tour-text");
  const linkEl = bubble.querySelector(".tour-link");

  // The shout when the visitor scrolls away from him.
  const wait = document.createElement("div");
  wait.className = "tour-wait";
  wait.setAttribute("aria-hidden", "true");
  wait.textContent = WAIT_LINE;
  document.body.appendChild(wait);

  const st = {
    x: 0, y: 0, top: 0, facing: 1, frame: "idle", moving: false, catching: false, token: 0,
    spot: null, talking: false, greet: true, closed: false, lastPointer: -1e9, pointer: null,
    pointerSpot: null, visitorMoved: false, raf: 0, stopMotion: null, scale: 0,
  };
  let hideTimer = 0, wanderTimer = 0, lookTimer = 0, hoverTimer = 0, waitTimer = 0, helloTimer = 0;
  // cached layout numbers, refreshed on resize and at the start of each move (#8)
  const lay = { vw: 0, nav: 0, docH: 0 };
  const measure = () => {
    lay.vw = document.documentElement.clientWidth;
    lay.nav = document.querySelector(".topbar")?.getBoundingClientRect().height || 0;
    lay.docH = document.documentElement.scrollHeight;
  };
  const dialogOpen = () => !!document.querySelector("dialog[open]");
  const mobile = () => window.innerWidth < 700;
  const scale = () => (mobile() ? 2.5 : 4);
  const spriteW = () => COLS * scale();
  const spriteH = () => ROWS * scale();
  const now = () => performance.now();
  const vw = () => lay.vw;
  const clampX = (x) => Math.max(8, Math.min(vw() - spriteW() - 8, x));
  const navH = () => lay.nav;
  const maxFloor = () => lay.docH - 4;
  // where his feet go to be in view: the bottom edge of the visitor's screen
  const floorTarget = () => Math.min(maxFloor(), window.scrollY + window.innerHeight - (mobile() ? 8 : 12));

  function setFrame(name) {
    if (st.frame === name && st.scale) return;
    st.frame = name;
    for (const [n, g] of Object.entries(frames)) g.style.display = n === name ? "" : "none";
  }

  // On arrival he stands in the empty right side of the hero.
  function greetSpot() {
    if (!st.greet || mobile()) return null;
    const intro = spots[0].el.getBoundingClientRect();
    const words = spots[0].el.querySelector(".intro-row > div")?.getBoundingClientRect();
    const pills = spots[0].el.querySelector(".social-row")?.getBoundingClientRect();
    const bw = 300, bh = bubble.offsetHeight || 90;
    const gx = intro.right - spriteW();
    const bx = gx - 14 - bw, by = intro.top + 14;
    if (words && bx < words.right + 16) return null;
    if (pills && bx < pills.right && by + bh > pills.top - 8) return null;
    if (pills && gx < pills.right + 8 && intro.bottom - 18 > pills.top) return null;
    return { gx, gy: intro.bottom - spriteH() - 18 + window.scrollY, bx, by: by + window.scrollY };
  }

  function place() {
    const sw = spriteW(), sh = spriteH();
    if (st.scale !== scale()) {
      st.scale = scale();
      guide.style.width = sw + "px";
      guide.style.height = sh + "px";
    }
    sprite.style.transform = (st.facing < 0 ? "scaleX(-1) " : "") + (st.catching ? "rotate(7deg)" : "");
    const g = greetSpot();
    bubble.classList.toggle("is-greet", !!g);
    if (g) {
      st.x = g.gx; st.y = g.gy + sh; st.top = g.gy;
      guide.style.transform = `translate3d(${g.gx}px,${g.gy}px,0)`;
      Object.assign(bubble.style, { left: g.bx + "px", top: g.by + "px" });
      return;
    }
    st.x = clampX(st.x);
    st.y = Math.min(st.y, maxFloor());
    let top = st.y - sh;
    if (bubble.classList.contains("show")) {
      const bh = bubble.offsetHeight;
      if (mobile()) {
        // phone: the bubble sits at his feet line and he stands on top of it
        bubble.style.left = "";
        bubble.style.top = st.y - bh + "px";
        top = st.y - bh - 6 - sh;
      } else {
        const bw = bubble.offsetWidth, right = st.x + sw + 12;
        bubble.style.left = Math.max(12, right + bw > vw() - 12 ? st.x - 12 - bw : right) + "px";
        bubble.style.top = st.y - bh - 2 + "px";
      }
    }
    st.top = top;
    guide.style.transform = `translate3d(${st.x}px,${top}px,0)`;
  }

  // -1 he is above the screen, 1 below it, 0 the visitor can see him
  function offscreen() {
    const y = window.scrollY, sh = spriteH();
    if (st.top + sh < y + navH() + 4) return -1;
    if (st.top > y + window.innerHeight - 4) return 1;
    return 0;
  }

  function lanternPoint() {
    const r = sprite.getBoundingClientRect();
    const c = st.frame === "point" ? lantern.point : lantern.idle;
    const lx = st.facing < 0 ? COLS - c.x : c.x;
    return { x: r.left + (lx / COLS) * r.width, y: r.top + (c.y / ROWS) * r.height };
  }

  // Where his light lands: the visitor's own light if it is on the spot, else the spot's middle.
  function poolPoint() {
    // nudging: his light goes to the bottom middle of the screen, "this way down"
    if (st.nudge) return { x: vw() / 2, y: window.innerHeight - 40 };
    const a = st.spot.aimEl.getBoundingClientRect();
    const p = st.pointer;
    if (p && now() - st.lastPointer < 4000 && st.pointerSpot === st.spot) return { x: p.x, y: p.y };
    return { x: a.left + a.width / 2, y: a.top + Math.min(a.height * 0.55, 160) };
  }

  // The element his light actually lands on: the card itself, or for a whole section its title.
  let litEl = null;
  function light(el, P) {
    if (litEl !== el) {
      if (litEl) litEl.classList.remove("tour-lit");
      litEl = el;
      if (el) el.classList.add("tour-lit");
    }
    if (el && P) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tour-x", (P.x - r.left).toFixed(0) + "px");
      el.style.setProperty("--tour-y", (P.y - r.top).toFixed(0) + "px");
    }
  }

  function drawBeam() {
    const on = !st.closed && st.spot && st.frame === "point" && !st.moving && !offscreen();
    beam.classList.toggle("on", !!on);
    amb.classList.toggle("on", !!on);
    if (!on) { light(null); return; }
    const L = lanternPoint();
    const P = poolPoint();
    st.poolP = P;
    light(st.nudge ? null : st.spot.el.matches("[data-product-card], .tech-card") ? st.spot.el : st.spot.aimEl, P);
    amb.style.transform = `translate3d(${P.x.toFixed(0)}px,${P.y.toFixed(0)}px,0)`;
    glow.setAttribute("cx", L.x); glow.setAttribute("cy", L.y);
  }

  // Until the visitor moves their own light, his flashlight also moves the page searchlight.
  function shareLight() {
    if (st.visitorMoved || !st.spot || touchOnly.matches || mobile()) return;
    const P = poolPoint();
    try { window.dispatchEvent(new PointerEvent("pointermove", { clientX: P.x, clientY: P.y, pointerType: "mouse" })); } catch { /* old browser */ }
  }

  function hush() {
    window.clearTimeout(hideTimer);
    bubble.classList.remove("show");
    st.talking = false;
  }

  function say(line, link) {
    window.clearTimeout(hideTimer);
    textEl.textContent = line;
    if (link) { linkEl.hidden = false; linkEl.href = link.href; linkEl.textContent = link.label + " →"; } else linkEl.hidden = true;
    bubble.classList.add("show");
    st.talking = true;
    place();
    announce(line);
    const read = Math.min(12000, 3800 + line.length * 48);
    hideTimer = window.setTimeout(function done() {
      if (bubble.matches(":hover, :focus-within")) { hideTimer = window.setTimeout(done, 1500); return; }
      hush();
      place();
      scheduleWander();
    }, read);
  }

  // Only one walk or run at a time. Starting anything new stops the old one first,
  // so a cancelled walk never touches the state of the one that replaced it.
  function stopMotion() {
    if (st.raf) cancelAnimationFrame(st.raf);
    st.raf = 0;
    const stop = st.stopMotion;
    st.stopMotion = null;
    if (stop) stop();
  }
  function newToken() {
    stopMotion();
    return ++st.token;
  }

  // Walk to x along the bottom of the visitor's screen (re-aimed every frame, so a
  // momentum scroll mid-walk does not strand him).
  function walkTo(x, token) {
    return new Promise((resolve) => {
      measure();
      x = clampX(x);
      const fx = st.x, dx = x - fx;
      const dist = Math.hypot(dx, floorTarget() - st.y);
      if (dist < 3 || reduceMotion.matches) { st.x = x; st.y = floorTarget(); place(); return resolve(); }
      if (Math.abs(dx) > 2) st.facing = dx < 0 ? -1 : 1;
      st.moving = true;
      drawBeam();
      const dur = Math.min(1800, Math.max(320, dist / 0.42));
      let t0 = 0, fy = st.y;
      st.stopMotion = () => { st.moving = false; resolve(); };
      const step = (t) => {
        if (!t0) t0 = t;
        const k = Math.min(1, Math.max(0, (t - t0) / dur));
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        st.x = fx + dx * e;
        st.y = fy + (floorTarget() - fy) * e;
        setFrame(Math.floor((t - t0) / 130) % 2 ? "walk2" : "walk1");
        place();
        if (k < 1) st.raf = requestAnimationFrame(step);
        else { st.raf = 0; st.stopMotion = null; st.moving = false; resolve(); }
      };
      st.raf = requestAnimationFrame(step);
    });
  }

  // The visitor scrolled away and left him behind: "Wait for me!", then he runs to catch up.
  // He chases the bottom of their screen, so he still arrives if they keep scrolling.
  function catchUp(token) {
    return new Promise((resolve) => {
      measure();
      const from = offscreen();
      if (!from) return resolve();
      st.greet = false;
      hush();
      if (reduceMotion.matches) { st.y = floorTarget(); place(); return resolve(); }
      st.catching = true;
      st.moving = true;
      drawBeam();
      window.clearTimeout(waitTimer);
      wait.classList.add("show");
      guide.classList.add("is-running");
      const aimWait = (down) => {
        guide.dataset.dir = down ? "down" : "up";
        wait.classList.toggle("from-top", down);
        wait.classList.toggle("from-bottom", !down);
        wait.style.left = Math.max(12, Math.min(vw() - 150, st.x + spriteW() / 2 - 60)) + "px";
      };
      aimWait(from < 0);
      let last = 0, t0 = 0;
      const finish = () => {
        st.raf = 0;
        st.stopMotion = null;
        st.catching = false;
        st.moving = false;
        guide.classList.remove("is-running");
        if (st.closed) { wait.classList.remove("show"); return resolve(); }
        setFrame("idle");
        place();
        waitTimer = window.setTimeout(() => wait.classList.remove("show"), 450);
        resolve();
      };
      st.stopMotion = finish;
      const step = (t) => {
        if (!t0) t0 = last = t;
        const dt = Math.min(48, Math.max(0, t - last));
        last = t;
        const sh = spriteH(), y = window.scrollY, vh = window.innerHeight;
        let top = st.y - sh;
        // he is never more than a step off the edge of the screen
        if (top < y - sh) top = y - sh;
        if (top > y + vh) top = y + vh;
        const goal = floorTarget() - sh;
        const d = goal - top;
        aimWait(d >= 0);
        top += Math.sign(d) * Math.min(Math.abs(d), 1.2 * dt);
        st.y = top + sh;
        setFrame(Math.floor((t - t0) / 80) % 2 ? "walk2" : "walk1");
        place();
        if (Math.abs(goal - top) > 1) st.raf = requestAnimationFrame(step);
        else finish();
      };
      st.raf = requestAnimationFrame(step);
    });
  }

  // Go to a spot, aim the flashlight, and say something about it.
  async function visit(spot, line, link, nudge) {
    if (st.closed) return;
    const token = newToken();
    window.clearTimeout(wanderTimer);
    window.clearTimeout(helloTimer);
    st.spot = spot;
    st.nudge = !!nudge;
    if (st.greet && spot !== spots[0]) { st.greet = false; place(); }
    if (st.frame === "point") setFrame("idle");
    hush();
    drawBeam();
    if (offscreen()) {
      await catchUp(token);
      if (token !== st.token) return;
    }
    const a = spot.aimEl.getBoundingClientRect();
    const p = st.pointer && now() - st.lastPointer < 4000 ? st.pointer.x : a.left + a.width / 2;
    // stand a little to one side of the light, so he and his bubble do not cover it
    const side = p > vw() * 0.55 ? -1 : 1;
    let x = mobile() ? (side > 0 ? 12 : vw() - spriteW() - 12) : p + side * 170 - spriteW() / 2;
    // wide screens: stand in the empty margin nearest their light, off the text
    const col = (spots[1] || spots[0]).el.getBoundingClientRect();
    if (!mobile() && col.left >= spriteW() + 16) {
      x = p < vw() / 2 ? (col.left - spriteW()) / 2 : col.right + (vw() - col.right - spriteW()) / 2;
    }
    if (!st.greet) await walkTo(x, token);
    if (token !== st.token) return;
    const P = poolPoint();
    st.facing = P.x < st.x + spriteW() / 2 ? -1 : 1;
    setFrame("point");
    if (!nudge) spot.said = now();
    spot.lastShown = now();
    say(line, link);
    drawBeam();
    shareLight();
  }

  function nextHoverLine(spot) {
    const lines = spot.hover || [spot.look];
    const line = lines[spot.turn % lines.length];
    spot.turn++;
    return line;
  }

  // The visitor's light landed somewhere: break off and go there, after a short settle
  // so a mouse sweeping across the page does not make him jitter.
  function onLight(spot, x, tap) {
    if (st.closed || !spot || dialogOpen()) return;
    window.clearTimeout(hoverTimer);
    if (st.spot === spot && !st.nudge && (st.moving || st.talking)) return;
    hoverTimer = window.setTimeout(() => {
      if (!tap && !st.nudge && st.spot === spot && spot.said && now() - spot.said < 12000) return;
      if (!st.moving) {
        // a quick look toward their light before he sets off
        const before = st.facing;
        st.facing = x < st.x + spriteW() / 2 ? -1 : 1;
        if (before !== st.facing) place();
      }
      visit(spot, nextHoverLine(spot), spot.link);
    }, tap ? 0 : 260);
  }

  // Nobody is pointing at anything: wander to something they have scrolled to and not heard about.
  function scheduleWander() {
    window.clearTimeout(wanderTimer);
    if (st.closed || reduceMotion.matches) return;
    wanderTimer = window.setTimeout(wander, 4500);
  }

  function inView(el, need) {
    const r = el.getBoundingClientRect();
    const vis = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 64);
    return vis > Math.min(r.height, window.innerHeight) * need;
  }

  // Is the visitor's own light on something right now? Then he leaves them to it.
  function visitorLighting() {
    if (!st.visitorMoved || !st.pointer || touchOnly.matches) return false;
    if (now() - st.lastPointer < 1500) return true;
    return !!st.pointerSpot && spotFor(document.elementFromPoint(st.pointer.x, st.pointer.y)) === st.pointerSpot;
  }

  // Nothing lit: he guides. First anything on screen he has not covered, in page order,
  // then he shines his light down toward the next part, then he goes round again.
  let nudgeTurn = 0, nudged = false;
  function wander() {
    if (st.closed || st.moving || st.talking || reduceMotion.matches) return;
    if (dialogOpen() || visitorLighting()) return scheduleWander();
    const end = spots.find((s) => s.closer);
    if (end && !end.closerSaid && inView(end.el, 0.45)) {
      end.closerSaid = true;
      return visit(end, end.closer);
    }
    const fresh = spots.find((s) => s !== spots[0] && !s.said && (s.look || s.hover) && inView(s.el, 0.6));
    if (fresh) return visit(fresh, fresh.look || nextHoverLine(fresh), fresh.link);
    const below = spots.find((s) => s !== end && !s.said && s.el.getBoundingClientRect().top > window.innerHeight * 0.7);
    if (below && !nudged) { nudged = true; return visit(below, NUDGE_LINES[nudgeTurn++ % NUDGE_LINES.length], null, true); }
    const again = spots.filter((s) => s.hover && inView(s.el, 0.6)).sort((a, b) => (a.lastShown || 0) - (b.lastShown || 0))[0];
    if (again) visit(again, nextHoverLine(again), again.link);
  }

  // Idle life: an occasional glance around.
  function idleLife() {
    window.clearTimeout(lookTimer);
    if (st.closed || reduceMotion.matches) return;
    lookTimer = window.setTimeout(() => {
      if (!st.closed && !st.moving && !st.talking && !reduceMotion.matches && st.frame !== "point") { st.facing *= -1; place(); }
      idleLife();
    }, 4200 + Math.random() * 2600);
  }

  // Pointer (desktop): the page searchlight follows the mouse, so the mouse is "their light".
  document.addEventListener("pointermove", (e) => {
    if (!e.isTrusted || e.pointerType === "touch") return;
    st.pointer = { x: e.clientX, y: e.clientY };
    st.lastPointer = now();
    st.visitorMoved = true;
    const spot = spotFor(e.target);
    st.pointerSpot = spot;
    if (spot && (spot !== spots[0] || !st.greet)) onLight(spot, e.clientX);
    else window.clearTimeout(hoverTimer);
  }, { passive: true });
  // Keyboard and touch: focusing or tapping a spot counts as shining a light on it.
  document.addEventListener("focusin", (e) => {
    const spot = spotFor(e.target);
    if (spot && !e.target.closest(".tour-bubble")) {
      const r = e.target.getBoundingClientRect();
      onLight(spot, r.left + r.width / 2);
    }
  });
  document.addEventListener("pointerup", (e) => {
    if (e.pointerType !== "touch") return;
    const spot = spotFor(e.target);
    if (spot && !e.target.closest("a, button, .tour-bubble")) onLight(spot, e.clientX, true);
  });

  // Escape quiets him for the rest of the visit (no buttons, by design).
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || st.closed || e.defaultPrevented || dialogOpen()) return;
    st.closed = true;
    newToken();
    [hideTimer, wanderTimer, lookTimer, hoverTimer, waitTimer, helloTimer, settle, beamSettle].forEach((t) => window.clearTimeout(t));
    hush();
    wait.classList.remove("show");
    beam.classList.remove("on");
    amb.classList.remove("on");
    light(null);
    document.body.classList.add("tour-quiet");
  });

  // While the page scrolls, the beam fades out instead of being redrawn every frame (a
  // full-screen repaint); the light on the card stays, and he re-aims once scrolling stops.
  let raf = 0, settle = 0, beamSettle = 0;
  window.addEventListener("scroll", () => {
    if (st.closed) return;
    nudged = false;
    st.pointerSpot = null;
    if (st.nudge) { st.nudge = false; if (!st.moving) setFrame("idle"); }
    beam.classList.add("scrolling");
    amb.classList.add("scrolling");
    window.clearTimeout(beamSettle);
    beamSettle = window.setTimeout(() => { beam.classList.remove("scrolling"); amb.classList.remove("scrolling"); drawBeam(); }, 140);
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      if (st.closed || st.catching || !offscreen() || reduceMotion.matches) return;
      window.clearTimeout(hoverTimer);
      window.clearTimeout(wanderTimer);
      window.clearTimeout(helloTimer);
      const token = newToken();
      catchUp(token).then(() => { if (token === st.token) scheduleWander(); });
    });
    window.clearTimeout(settle);
    settle = window.setTimeout(() => {
      if (st.closed || st.moving) return;
      // reduced motion: no running, he is simply there when the scrolling stops
      if (reduceMotion.matches) {
        if (offscreen()) { st.greet = false; hush(); st.spot = null; setFrame("idle"); st.y = floorTarget(); place(); drawBeam(); }
        return;
      }
      if (!st.talking) wander();
    }, 450);
  }, { passive: true });
  window.addEventListener("resize", () => { if (st.closed) return; measure(); place(); drawBeam(); }, { passive: true });

  document.body.classList.add("tour-ready");
  measure();
  st.x = mobile() ? 12 : vw() - spriteW() - 24;
  st.y = floorTarget();
  st.facing = -1;
  setFrame("idle");
  place();
  idleLife();
  // Already here when the page loads: a hello, with his light on the name.
  helloTimer = window.setTimeout(() => {
    if (st.closed || st.spot || st.moving || !inView(spots[0].el, 0.3)) return scheduleWander();
    const hello = touchOnly.matches || mobile() ? spots[0].welcomeTouch || spots[0].welcome : spots[0].welcome;
    st.spot = spots[0];
    setFrame("point");
    spots[0].said = now();
    say(hello);
    // screen readers also hear how to quiet him (WCAG 2.2.2)
    live.textContent = "";
    window.clearTimeout(liveTimer);
    liveTimer = window.setTimeout(() => { live.textContent = hello + " Press Escape to quiet the guide."; }, 60);
    drawBeam();
    shareLight();
  }, reduceMotion.matches ? 0 : 450);

  // Small read-only hook for tests.
  window.portfolioTour = {
    get state() {
      return { spot: st.spot ? st.spot.spot : null, frame: st.frame, moving: st.moving, catching: st.catching,
        talking: st.talking, line: textEl.textContent, closed: st.closed, beam: beam.classList.contains("on"), pool: st.poolP || null,
        greet: st.greet, offscreen: offscreen(), waiting: wait.classList.contains("show") };
    },
  };
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
else build();
