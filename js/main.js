/* ============================================================
   Arnel Agusdan — portfolio behaviour
   (no frameworks, no dependencies)
   ============================================================ */
(function () {
  "use strict";
  const root = document.documentElement;
  const body = document.body;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Project data ----------
     Real tools & apps from the MSP / BI data-engineering stack.
     Described by capability + tech only — no end-client names or data. */
  const PROJECTS = [
    {
      title: "AI Ticket QA for HaloPSA",
      cat: "auto", catLabel: "automation",
      desc: "An AI grader for support tickets: it reads each HaloPSA ticket and its activity, has a Judge score it against a weighted 12-rule / 6-domain quality rubric (documentation, communication, process), then a Coach writes short feedback — posting one hidden note per ticket and a batch quality report. Read-only against the Halo API.",
      tags: ["Python", "LLM Judge + Coach", "Halo REST API", "QA rubric"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="box" x="16" y="30" width="58" height="62" rx="5"/>
        <line class="ln" x1="26" y1="44" x2="64" y2="44"/>
        <line class="ln" x1="26" y1="54" x2="64" y2="54"/>
        <line class="ln" x1="26" y1="64" x2="56" y2="64"/>
        <text class="tx" x="22" y="108">ticket</text>
        <line class="ac flow" x1="78" y1="60" x2="102" y2="60"/>
        <rect class="boxac" x="104" y="26" width="94" height="68" rx="5"/>
        <path class="acf" d="M114 39 l4 4 7 -8"/>
        <line class="mu" x1="130" y1="40" x2="190" y2="40"/>
        <path class="acf" d="M114 55 l4 4 7 -8" style="animation-delay:.3s"/>
        <line class="mu" x1="130" y1="56" x2="190" y2="56"/>
        <line class="ac" x1="114" y1="70" x2="124" y2="80"/>
        <line class="ac" x1="124" y1="70" x2="114" y2="80"/>
        <line class="mu" x1="130" y1="74" x2="180" y2="74"/>
        <text class="tx" x="112" y="108">12 rules</text>
        <line class="ac flow" x1="200" y1="60" x2="224" y2="60"/>
        <circle class="ln" cx="262" cy="56" r="25" fill="none"/>
        <path class="ac pulse" d="M262 31 a25 25 0 0 1 21 38" fill="none"/>
        <text class="act" x="251" y="61">87</text>
        <text class="tx" x="240" y="108">QA score</text>
      </svg>`
    },
    {
      title: "BI Dashboard Migration Platform",
      cat: "web", catLabel: "full-stack",
      desc: "Single-page app to extract, migrate, and review analytics assets between two BI platforms — browser-extension capture, a typed API backend, and schema-driven persistence, with live charts for reviewing the result.",
      tags: ["React", "TypeScript", "Hono", "Drizzle / Postgres"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="box" x="18" y="24" width="112" height="72" rx="6"/>
        <rect class="mu" x="28" y="34" width="38" height="5" rx="2"/>
        <rect class="ln" x="28" y="54" width="14" height="32"/>
        <rect class="ln" x="48" y="64" width="14" height="22"/>
        <rect class="ln" x="68" y="48" width="14" height="38"/>
        <polyline class="ac" points="92,72 102,60 112,66 122,52"/>
        <line class="ac flow" x1="150" y1="60" x2="170" y2="60"/>
        <path class="acf" d="M168 55 l10 5 -10 5 z"/>
        <rect class="boxac" x="190" y="24" width="112" height="72" rx="6"/>
        <rect class="mu" x="200" y="34" width="38" height="5" rx="2"/>
        <rect class="acf pulse" x="200" y="54" width="14" height="32"/>
        <rect class="acf pulse" x="220" y="64" width="14" height="22" style="animation-delay:.25s"/>
        <rect class="acf pulse" x="240" y="48" width="14" height="38" style="animation-delay:.5s"/>
        <polyline class="ac" points="264,72 274,62 284,66 294,54"/>
      </svg>`
    },
    {
      title: "Dataset Audit App & CLI",
      cat: "data", catLabel: "data",
      desc: "Full-stack app plus a companion CLI to audit multi-tenant warehouse datasets — surfacing gaps and inconsistencies before they reach a dashboard. Containerised for repeatable deployment.",
      tags: ["TypeScript", "Drizzle", "Docker", "CLI"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="box" x="22" y="22" width="196" height="78" rx="6"/>
        <line class="ln" x1="22" y1="42" x2="218" y2="42"/>
        <line class="ln" x1="22" y1="63" x2="218" y2="63"/>
        <line class="ln" x1="22" y1="82" x2="218" y2="82"/>
        <line class="ln" x1="92" y1="22" x2="92" y2="100"/>
        <line class="ln" x1="156" y1="22" x2="156" y2="100"/>
        <circle class="acf pulse" cx="34" cy="53" r="3"/>
        <rect class="acf pulse" x="102" y="68" width="40" height="8" rx="2" style="animation-delay:.3s"/>
        <circle class="acf pulse" cx="34" cy="91" r="3" style="animation-delay:.6s"/>
        <circle class="ac" cx="252" cy="58" r="17"/>
        <path class="ac flow" d="M245 58 l5 6 10 -12"/>
        <line class="ac" x1="264" y1="70" x2="286" y2="92"/>
      </svg>`
    },
    {
      title: "Safe SQL Query Runner",
      cat: "data", catLabel: "data",
      desc: "Ad-hoc read-only SQL against the warehouse with hard guardrails: SELECT-only validation, no DDL or statement chaining, automatic tenant-placeholder injection, paged retrieval, and dual run-time metrics on every query.",
      tags: ["TypeScript", "SQL", "Guardrails", "Hono"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="box" x="20" y="22" width="190" height="76" rx="6"/>
        <text class="act" x="32" y="46">&gt; SELECT *</text>
        <text class="tx" x="32" y="64" opacity="0.8">  FROM users</text>
        <rect class="ac pulse" x="32" y="74" width="74" height="12" rx="3"/>
        <path class="ac" d="M262 24 l28 10 v20 c0 21 -15 32 -28 39 c-13 -7 -28 -18 -28 -39 v-20 z"/>
        <path class="ac flow" d="M250 58 l9 9 17 -21"/>
        <text class="tx" x="236" y="108">read-only</text>
      </svg>`
    },
    {
      title: "Support Ticket Triage Agent",
      cat: "auto", catLabel: "automation",
      desc: "A scheduled Python agent that reads the HaloPSA support triage queue every few minutes, classifies each ticket (issue vs. request), routes it to the right type and owner, and flags likely duplicates — read-only by design, emitting a plan and a private note instead of writing silently.",
      tags: ["Python", "HaloPSA API", "Task Scheduler", "Classification"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="box" x="18" y="42" width="72" height="40" rx="5"/>
        <rect class="box" x="25" y="35" width="72" height="40" rx="5"/>
        <rect class="boxac" x="32" y="28" width="72" height="40" rx="5"/>
        <rect class="mu" x="42" y="40" width="42" height="4" rx="2"/>
        <rect class="mu" x="42" y="50" width="30" height="4" rx="2"/>
        <path class="ac flow" d="M110 48 C152 48 150 34 196 34"/>
        <path class="ac flow" d="M110 58 C152 58 150 86 196 86"/>
        <rect class="box" x="196" y="20" width="108" height="28" rx="5"/>
        <text class="tx" x="208" y="38">issue → owner</text>
        <rect class="box" x="196" y="72" width="108" height="28" rx="5"/>
        <text class="tx" x="206" y="90">request → build</text>
      </svg>`
    },
    {
      title: "MSP Platform Integration Pipeline",
      cat: "auto", catLabel: "automation",
      desc: "An agentic pipeline that researches and builds third-party MSP integrations end-to-end: it reads a vendor's API docs, proposes the scope and per-endpoint sync intervals, runs a reuse check, then scaffolds the integration record, auth, endpoints, tables, migrations, and dashboards — with staged releases and rollback. Used to ship 20+ platforms (Microsoft 365, Kaseya, Veeam, UniFi, Fortinet, SentinelOne, 3CX and more).",
      tags: ["Python", "Vendor APIs", "Release gates", "Orchestration"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="box" x="16" y="30" width="40" height="50" rx="4"/>
        <line class="ln" x1="24" y1="43" x2="48" y2="43"/>
        <line class="ln" x1="24" y1="52" x2="48" y2="52"/>
        <line class="ln" x1="24" y1="61" x2="42" y2="61"/>
        <text class="tx" x="14" y="98">vendor API</text>
        <line class="ac flow" x1="56" y1="55" x2="290" y2="55"/>
        <circle class="acf pulse" cx="92" cy="55" r="6"/>
        <circle class="boxac pulse" cx="150" cy="55" r="6" style="animation-delay:.3s"/>
        <circle class="boxac pulse" cx="208" cy="55" r="6" style="animation-delay:.6s"/>
        <circle class="boxac pulse" cx="266" cy="55" r="6" style="animation-delay:.9s"/>
        <text class="tx" x="70" y="80">research</text>
        <text class="tx" x="128" y="80">scaffold</text>
        <text class="tx" x="182" y="80">endpoints</text>
        <text class="tx" x="252" y="80">sync</text>
      </svg>`
    },
    {
      title: "PSA API Toolkit",
      cat: "tool", catLabel: "tooling",
      desc: "A read-only client and search layer over the PSA ticketing API that the agents are built on — GET-only helpers, token handling, and reusable query utilities kept deliberately side-effect-free.",
      tags: ["Python", "REST", "API client"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="acf" x="22" y="26" width="34" height="16" rx="8" opacity="0.18"/>
        <text class="act" x="29" y="38">GET</text>
        <line class="ac flow" x1="64" y1="34" x2="188" y2="34"/>
        <rect class="acf" x="22" y="56" width="34" height="16" rx="8" opacity="0.18"/>
        <text class="act" x="29" y="68">GET</text>
        <line class="ac flow" x1="64" y1="64" x2="166" y2="64" style="animation-delay:.2s"/>
        <rect class="acf" x="22" y="86" width="34" height="16" rx="8" opacity="0.18"/>
        <text class="act" x="29" y="98">GET</text>
        <line class="ac flow" x1="64" y1="94" x2="180" y2="94" style="animation-delay:.4s"/>
        <circle class="ac" cx="250" cy="52" r="13"/>
        <line class="ac" x1="260" y1="62" x2="288" y2="90"/>
        <line class="ac" x1="276" y1="78" x2="286" y2="68"/>
        <line class="ac" x1="283" y1="85" x2="292" y2="76"/>
      </svg>`
    },
    {
      title: "Design System & AI UI Guidelines",
      cat: "tool", catLabel: "tooling",
      desc: "A documented UI system and principle set — 'a control room, not a showroom' — that steers AI coding tools toward dense, semantic, token-driven interfaces with prescribed loading / error / empty states.",
      tags: ["Design system", "Tokens", "Docs", "DX"],
      art: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
        <rect class="acf pulse" x="22" y="22" width="20" height="20" rx="4"/>
        <rect class="box" x="48" y="22" width="20" height="20" rx="4"/>
        <rect class="mu pulse" x="74" y="22" width="20" height="20" rx="4" style="animation-delay:.5s"/>
        <rect class="box" x="100" y="22" width="20" height="20" rx="4"/>
        <rect class="acf pulse" x="22" y="60" width="62" height="24" rx="6" style="animation-delay:.3s"/>
        <rect class="box" x="96" y="60" width="92" height="24" rx="6"/>
        <line class="mu" x1="106" y1="72" x2="156" y2="72"/>
        <line class="ln" x1="214" y1="30" x2="300" y2="30"/>
        <line class="ln" x1="214" y1="46" x2="300" y2="46"/>
        <line class="ln" x1="214" y1="62" x2="300" y2="62"/>
        <line class="ln" x1="214" y1="78" x2="300" y2="78"/>
        <line class="ln" x1="214" y1="94" x2="300" y2="94"/>
        <line class="ln" x1="262" y1="24" x2="262" y2="100"/>
      </svg>`
    }
  ];

  /* ---------- Render work grid ---------- */
  const grid = document.getElementById("workGrid");
  function render(filter) {
    grid.innerHTML = "";
    PROJECTS.forEach(function (p, i) {
      if (filter && filter !== "all" && p.cat !== filter) return;
      const card = document.createElement("article");
      card.className = "work-card";
      card.style.animationDelay = (i % 6) * 0.04 + "s";
      card.innerHTML =
        '<div class="work-head">' +
          '<span class="work-index">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="work-cat">' + p.catLabel + '</span>' +
        '</div>' +
        (p.art ? '<div class="work-art">' + p.art + '</div>' : '') +
        '<h3 class="work-title">' + p.title + '</h3>' +
        '<p class="work-desc">' + p.desc + '</p>' +
        '<ul class="work-tags">' + p.tags.map(function (t) { return "<li>" + t + "</li>"; }).join("") + '</ul>';
      grid.appendChild(card);
    });
  }
  render("all");

  /* ---------- Filters ---------- */
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      render(btn.getAttribute("data-filter"));
    });
  });

  /* ---------- Theme ---------- */
  const themeToggle = document.getElementById("themeToggle");
  let stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  if (stored === "light" || stored === "dark") root.setAttribute("data-theme", stored);
  themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    drawPipeline(); // recolor canvas
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  function closeMenu() { navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }
  menuToggle.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });

  /* ---------- Rotating role text ---------- */
  const rotator = document.getElementById("rotator");
  const WORDS = [
    "AI ticket-triage agents",
    "ticket-quality QA systems",
    "MSP platform integrations",
    "full-stack support tools",
    "safe, read-only-by-design tooling"
  ];
  if (rotator) {
    if (prefersReduced) {
      rotator.textContent = WORDS[0];
    } else {
      let wi = 0, ci = 0, deleting = false;
      rotator.textContent = "";
      (function tick() {
        const word = WORDS[wi];
        if (!deleting) {
          ci++;
          rotator.textContent = word.slice(0, ci);
          if (ci === word.length) { deleting = true; return setTimeout(tick, 1500); }
          return setTimeout(tick, 52);
        }
        ci--;
        rotator.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % WORDS.length; return setTimeout(tick, 320); }
        return setTimeout(tick, 26);
      })();
    }
  }

  /* ---------- Scroll progress + nav + spy ---------- */
  const nav = document.getElementById("nav");
  const progress = document.getElementById("progress");
  const toTop = document.getElementById("toTop");
  const sections = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
  const navAs = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    nav.classList.toggle("scrolled", y > 8);
    if (y > 420 && y > lastY && !navLinks.classList.contains("open")) nav.classList.add("hidden");
    else nav.classList.remove("hidden");
    toTop.classList.toggle("show", y > 620);
    lastY = y;

    let current = "";
    sections.forEach(function (s) { if (y >= s.offsetTop - 120) current = s.id; });
    navAs.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Reveal + count-up ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  const counters = document.querySelectorAll(".stat-num");
  const cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.getAttribute("data-count"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      if (prefersReduced) { el.textContent = target + suffix; cio.unobserve(el); return; }
      let n = 0;
      const step = Math.max(1, Math.round(target / 24));
      const t = setInterval(function () {
        n += step;
        if (n >= target) { n = target; clearInterval(t); }
        el.textContent = n + suffix;
      }, 30);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(function (c) { cio.observe(c); });

  /* ---------- Mouse spotlight + magnetic + tilt ---------- */
  const spotlight = document.getElementById("spotlight");
  if (!prefersReduced && window.matchMedia("(pointer:fine)").matches) {
    body.classList.add("has-pointer");
    window.addEventListener("pointermove", function (ev) {
      spotlight.style.transform = "translate(" + ev.clientX + "px," + ev.clientY + "px)";
    }, { passive: true });

    document.querySelectorAll("[data-magnetic]").forEach(function (el) {
      el.addEventListener("pointermove", function (ev) {
        const r = el.getBoundingClientRect();
        const mx = ev.clientX - (r.left + r.width / 2);
        const my = ev.clientY - (r.top + r.height / 2);
        el.style.transform = "translate(" + mx * 0.25 + "px," + my * 0.35 + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });

    const tilt = document.querySelector("[data-tilt]");
    if (tilt) {
      tilt.addEventListener("pointermove", function (ev) {
        const r = tilt.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width - 0.5;
        const py = (ev.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = "perspective(1000px) rotateX(" + (-py * 3) + "deg) rotateY(" + (px * 3) + "deg)";
      });
      tilt.addEventListener("pointerleave", function () { tilt.style.transform = ""; });
    }
  }

  /* ---------- Featured canvas: animated data pipeline ---------- */
  const canvas = document.getElementById("pipeCanvas");
  let rafId = null;
  function cssVar(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

  function drawPipeline() {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const accent = cssVar("--accent") || "#c7f36b";
    const dim = cssVar("--text-mut") || "#5b5b61";
    const txt = cssVar("--text-dim") || "#8a8a90";
    const border = cssVar("--border") || "#222226";
    const surface = cssVar("--bg-soft") || "#0f0f11";
    cancelAnimationFrame(rafId);

    const labels = ["Ticket\nqueue", "Agent\nclassify", "Validate\n(read-only)", "Plan /\ndataset"];
    const n = labels.length;
    const bw = 82, bh = 54;
    const gap = (W - bw * n) / (n + 1);
    const cy = H * 0.42;
    const boxes = labels.map(function (l, i) {
      return { x: gap + i * (bw + gap), y: cy - bh / 2, label: l };
    });

    let start = null;
    function frame(ts) {
      if (start === null) start = ts;
      const elapsed = prefersReduced ? 999999 : ts - start;
      ctx.clearRect(0, 0, W, H);

      // connectors
      for (let i = 0; i < n - 1; i++) {
        const a = boxes[i], b = boxes[i + 1];
        const x1 = a.x + bw, x2 = b.x, y = cy;
        ctx.strokeStyle = border; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        // arrow head
        ctx.fillStyle = dim;
        ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - 6, y - 4); ctx.lineTo(x2 - 6, y + 4); ctx.closePath(); ctx.fill();
      }

      // boxes
      boxes.forEach(function (box, i) {
        ctx.fillStyle = surface;
        ctx.strokeStyle = border; ctx.lineWidth = 1.5;
        roundRect(ctx, box.x, box.y, bw, bh, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = txt; ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const lines = box.label.split("\n");
        lines.forEach(function (ln, li) {
          ctx.fillText(ln, box.x + bw / 2, box.y + bh / 2 + (li - (lines.length - 1) / 2) * 13);
        });
      });

      // traveling packet along the whole chain
      const totalLen = (n - 1);
      const prog = (elapsed / 2200) % 1;            // 0..1 loops
      const seg = Math.min(n - 2, Math.floor(prog * totalLen));
      const segProg = (prog * totalLen) - seg;
      const a = boxes[seg], b = boxes[seg + 1];
      const px = (a.x + bw) + ((b.x) - (a.x + bw)) * segProg;
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(px, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(px, cy, 10, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;

      // caption
      ctx.fillStyle = dim; ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillText("ticket → validated dataset", gap, H - 16);

      if (!prefersReduced) rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  if (canvas) {
    const vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) drawPipeline();
        else cancelAnimationFrame(rafId);
      });
    }, { threshold: 0.2 });
    vio.observe(canvas);
    drawPipeline();
  }

  /* ---------- Command palette (Ctrl/Cmd + K) ---------- */
  (function () {
    const cmdk = document.getElementById("cmdk");
    const input = document.getElementById("cmdkInput");
    const list = document.getElementById("cmdkList");
    const btn = document.getElementById("cmdkBtn");
    if (!cmdk || !input || !list) return;

    function go(hash) { const el = document.querySelector(hash); if (el) el.scrollIntoView({ behavior: "smooth" }); }
    const ITEMS = [
      { label: "About", ic: "▹", key: "01", act: function () { go("#about"); } },
      { label: "Experience", ic: "▹", key: "02", act: function () { go("#experience"); } },
      { label: "Selected work", ic: "▹", key: "03", act: function () { go("#work"); } },
      { label: "Stack", ic: "▹", key: "04", act: function () { go("#stack"); } },
      { label: "Contact", ic: "▹", key: "05", act: function () { go("#contact"); } },
      { label: "Email Arnel", ic: "✉", key: "mail", act: function () { window.location.href = "mailto:agusdan.nell@gmail.com"; } },
      { label: "Toggle theme", ic: "◐", key: "theme", act: function () { themeToggle.click(); } },
      { label: "Back to top", ic: "↑", key: "top", act: function () { window.scrollTo({ top: 0, behavior: "smooth" }); } }
    ];
    let filtered = ITEMS.slice(), active = 0;

    function paint() { Array.prototype.forEach.call(list.children, function (li, i) { li.classList.toggle("active", i === active); }); }
    function renderList() {
      list.innerHTML = "";
      if (!filtered.length) { list.innerHTML = '<li class="cmdk-empty">No matches</li>'; return; }
      filtered.forEach(function (it, i) {
        const li = document.createElement("li");
        li.className = "cmdk-item" + (i === active ? " active" : "");
        li.setAttribute("role", "option");
        li.innerHTML = '<span class="ci-ic">' + it.ic + '</span><span>' + it.label + '</span><span class="ci-key">' + it.key + '</span>';
        li.addEventListener("click", function () { run(it); });
        li.addEventListener("mousemove", function () { active = i; paint(); });
        list.appendChild(li);
      });
    }
    function open() { cmdk.hidden = false; input.value = ""; filtered = ITEMS.slice(); active = 0; renderList(); setTimeout(function () { input.focus(); }, 20); }
    function close() { cmdk.hidden = true; }
    function run(it) { close(); setTimeout(it.act, 60); }
    function scrollActive() { const el = list.children[active]; if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" }); }

    input.addEventListener("input", function () {
      const q = input.value.trim().toLowerCase();
      filtered = ITEMS.filter(function (it) { return it.label.toLowerCase().indexOf(q) !== -1; });
      active = 0; renderList();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(filtered.length - 1, active + 1); paint(); scrollActive(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(0, active - 1); paint(); scrollActive(); }
      else if (e.key === "Enter") { e.preventDefault(); if (filtered[active]) run(filtered[active]); }
      else if (e.key === "Escape") { close(); }
    });
    cmdk.querySelector("[data-cmdk-close]").addEventListener("click", close);
    if (btn) btn.addEventListener("click", open);
    window.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); cmdk.hidden ? open() : close(); }
    });
  })();

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
