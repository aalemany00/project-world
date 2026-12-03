/* ============ PROJECT WORLD - main.js ============
   Layer 1: pixel map, pins, card popups, menu, ticker,
   how-to panel, About panel, and dev log.
   Everything is drawn in code, so there are no image files.
   Card content lives in cards.js. Dev log lives in devlog.js.
=================================================== */
(function () {
  "use strict";

  var CARDS = window.CARDS || [];
  var SITE = window.SITE || {};
  var DEVLOG = window.DEVLOG || [];

  var HELP = [
    "Click any pin on the map to open that project's card.",
    "Green pins are projects I have shipped. Yellow pins are in progress. Red pins are ideas I have not built yet.",
    "The menu (top left) has About Me, the Quest Log to jump to any artifact, and the Dev Log.",
    "Click the little guide in the bottom-left corner for tips.",
    "On a keyboard: Tab moves between pins, Enter opens one, Esc closes anything.",
    "Coming soon: each pin will zoom into its own themed world."
  ];

  // ---------- tiny seeded random so the map looks the same every load ----------
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- island colour themes (one per future world) ----------
  var THEMES = {
    hub:   { land: "#4fae5a", land2: "#3f9a4c", shore: "#e8d9a0", deep: "#1c3a7a" },
    cyber: { land: "#5b3fa8", land2: "#4a3290", shore: "#ff4fd8", deep: "#1c2160" },
    ocean: { land: "#2aa6a0", land2: "#1f8a8c", shore: "#bff5f0", deep: "#0f4a73" },
    dusk:  { land: "#b8658a", land2: "#9d5075", shore: "#ffd1a6", deep: "#1e2a6a" },
    dark:  { land: "#4b4a52", land2: "#37363e", shore: "#8f2d2d", deep: "#10162f" },
    amber: { land: "#c79a3f", land2: "#a67e2f", shore: "#fff0c2", deep: "#2a1e55" },
    // Matches Think in Spanish's own Puerto Rico dialect palette (src/logic/dialectTheme.ts).
    caribbean: { land: "#1d6e73", land2: "#15585c", shore: "#f2d9a8", deep: "#0d2f4a" }
  };

  // ---------- draw the map ----------
  function drawMap() {
    var canvas = document.getElementById("map");
    var box = canvas.parentElement.getBoundingClientRect();
    var scale = Math.max(3, Math.round(box.height / 110));   // screen pixels per map pixel
    canvas.width = Math.max(40, Math.ceil(box.width / scale));
    canvas.height = Math.max(40, Math.ceil(box.height / scale));
    var ctx = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;
    var rScale = Math.min(H / 108, W / 130);               // keep islands from overlapping on narrow screens
    var rand = rng(20261008);

    // sea with dithered depth bands
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var band = (y / H) * 0.5 + (x / W) * 0.15;
        var checker = (x + y) % 2 === 0;
        var base = band < 0.28 ? "#0d1740" : band < 0.5 ? "#0f1d4d" : "#12235a";
        if (checker && rand() < 0.08) base = "#16296b";
        ctx.fillStyle = base;
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // faint grid lines (like a game map)
    ctx.fillStyle = "rgba(111,195,224,0.10)";
    for (var gx = 0; gx < W; gx += 24) ctx.fillRect(gx, 0, 1, H);
    for (var gy = 0; gy < H; gy += 18) ctx.fillRect(0, gy, W, 1);

    // islands
    CARDS.forEach(function (card, i) {
      var t = THEMES[card.theme] || THEMES.hub;
      var cx = Math.round(card.x / 100 * W);
      var cy = Math.round(card.y / 100 * H);
      var r = Math.max(5, Math.round((card.id === 1 ? 17 : 13) * rScale));
      var ph1 = i * 1.7 + 0.5, ph2 = i * 2.3 + 1.1;

      for (var py = cy - r - 6; py <= cy + r + 6; py++) {
        for (var px = cx - r - 8; px <= cx + r + 8; px++) {
          if (px < 0 || py < 0 || px >= W || py >= H) continue;
          var dx = (px - cx) * 0.85, dy = (py - cy) * 1.15;
          var ang = Math.atan2(dy, dx);
          var wob = 1 + 0.22 * Math.sin(ang * 3 + ph1) + 0.12 * Math.sin(ang * 5 + ph2);
          var d = Math.sqrt(dx * dx + dy * dy) / (r * wob);
          if (d < 1.35 && d >= 1.0) {
            // shallow water ring
            if ((px + py) % 2 === 0) { ctx.fillStyle = t.deep; ctx.fillRect(px, py, 1, 1); }
          } else if (d < 1.0) {
            var c = d > 0.88 ? t.shore : ((px + py * 2) % 7 === 0 ? t.land2 : t.land);
            ctx.fillStyle = c;
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // little decorations per theme
      var deco = rng(100 + i);
      for (var k = 0; k < 9; k++) {
        var a = deco() * Math.PI * 2, rr = deco() * r * 0.55;
        var dx2 = Math.round(cx + Math.cos(a) * rr), dy2 = Math.round(cy + Math.sin(a) * rr * 0.8);
        if (card.theme === "hub") {            // trees
          ctx.fillStyle = "#1d6b34"; ctx.fillRect(dx2, dy2 - 2, 2, 2);
          ctx.fillStyle = "#6b4423"; ctx.fillRect(dx2, dy2, 1, 1);
        } else if (card.theme === "cyber") {   // neon towers
          ctx.fillStyle = "#2a1f5c"; ctx.fillRect(dx2, dy2 - 3, 2, 4);
          ctx.fillStyle = k % 2 ? "#22e6ff" : "#ff4fd8"; ctx.fillRect(dx2, dy2 - 3, 1, 1);
        } else if (card.theme === "ocean") {   // bubbles
          ctx.fillStyle = "#bff5f0"; ctx.fillRect(dx2, dy2, 1, 1);
        } else if (card.theme === "dark") {    // gravestones
          ctx.fillStyle = "#9a99a3"; ctx.fillRect(dx2, dy2 - 2, 2, 3);
        } else {                                // dusk houses
          ctx.fillStyle = "#ffd1a6"; ctx.fillRect(dx2, dy2 - 1, 2, 2);
          ctx.fillStyle = "#6b2d4a"; ctx.fillRect(dx2, dy2 - 2, 2, 1);
        }
      }
    });

    // little waves
    var wave = rng(7);
    ctx.fillStyle = "rgba(191,233,255,0.35)";
    for (var n = 0; n < 40; n++) {
      var wx = Math.floor(wave() * W), wy = Math.floor(wave() * H);
      ctx.fillRect(wx, wy, 3, 1);
      ctx.fillRect(wx + 1, wy + 1, 1, 1);
    }
  }

  // ---------- pin sprites (octagon badge with a star or a "?") ----------
  function drawPin(canvas, status) {
    var ctx = canvas.getContext("2d");
    var shipped = status === "shipped";
    var inProgress = status === "in-progress";
    var fill = shipped ? "#3fbf6a" : inProgress ? "#e0b53f" : "#e0453f";
    var dark = shipped ? "#1d7a3f" : inProgress ? "#8e6e1b" : "#8e1f1b";
    var light = shipped ? "#8cf0ae" : inProgress ? "#f5dc8c" : "#ff8b85";
    var rows = [
      "..oooooooo..",
      ".oLLLLLLLLo.",
      "oLLffffffffo",
      "oLfffffffffo",
      "oLfffffffffo",
      "oLfffffffffo",
      "oLfffffffffo",
      "oLfffffffffo",
      "oLfffffffDDo",
      "oLfffffffDDo",
      ".oDDDDDDDDo.",
      "..oooooooo.."
    ];
    var map = { o: "#0a0f26", L: light, f: fill, D: dark };
    rows.forEach(function (row, y) {
      for (var x = 0; x < 12; x++) {
        var ch = row[x];
        if (ch !== ".") { ctx.fillStyle = map[ch]; ctx.fillRect(x, y, 1, 1); }
      }
    });
    ctx.fillStyle = "#fff";
    if (shipped || inProgress) {
      [[5,3],[6,3],[4,4],[5,4],[6,4],[7,4],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[4,6],[5,6],[6,6],[7,6],[4,7],[5,7],[6,7],[7,7],[3,8],[4,8],[7,8],[8,8]]
        .forEach(function (p) { ctx.fillRect(p[0], p[1], 1, 1); });
    } else {
      [[4,3],[5,3],[6,3],[7,3],[7,4],[7,5],[6,6],[5,6],[5,7],[5,9]]
        .forEach(function (p) { ctx.fillRect(p[0], p[1], 1, 1); });
    }
  }

  // ---------- guide sprite: Adrian's pixel character (guide.png) ----------
  //  guide.png is the cut-out sprite you supplied. The eyes are re-drawn on top of it
  //  so he can blink and look around. The numbers below are positions measured on the
  //  original 724 x 1283 picture, so they still work if guide.png is resized.
  //  (If you ever swap guide.png for a different picture, these numbers need updating.)
  var GUIDE_SRC = "guide.png";
  var GUIDE_REF = { w: 724, h: 1283 };
  var GUIDE_EYES = [                       // [x, y, width, height]
    { lens: [187, 461, 95, 93], iris: [222, 461, 33, 93] },
    { lens: [400, 461, 98, 93], iris: [431, 461, 32, 93] }
  ];
  var GUIDE_WHITE = "#fefefe", GUIDE_SKIN = "#facbb3", GUIDE_LID = "#0b0910";

  var guideImg = null;
  var heroState = { blink: false, look: 0 };
  var heroCanvases = [];

  function paintEyes(ctx, kx, ky) {
    GUIDE_EYES.forEach(function (eye) {
      var lx = eye.lens[0], ly = eye.lens[1], lw = eye.lens[2], lh = eye.lens[3];
      if (heroState.blink) {
        ctx.fillStyle = GUIDE_SKIN; ctx.fillRect(lx * kx, ly * ky, lw * kx, lh * ky);
        ctx.fillStyle = GUIDE_LID;  ctx.fillRect(lx * kx, (ly + lh * 0.45) * ky, lw * kx, Math.max(2, lh * 0.1 * ky));
        return;
      }
      if (heroState.look) {
        var ix = eye.iris[0], iy = eye.iris[1], iw = eye.iris[2], ih = eye.iris[3];
        var nx = Math.min(Math.max(ix + heroState.look * 26, lx + 2), lx + lw - iw - 2);
        ctx.fillStyle = GUIDE_WHITE; ctx.fillRect(lx * kx, ly * ky, lw * kx, lh * ky);
        ctx.drawImage(guideImg, ix * kx, iy * ky, iw * kx, ih * ky, nx * kx, iy * ky, iw * kx, ih * ky);
      }
    });
  }

  function paintHero(canvas) {
    if (!guideImg) return;
    if (canvas.width !== guideImg.naturalWidth) {
      canvas.width = guideImg.naturalWidth;
      canvas.height = guideImg.naturalHeight;
    }
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(guideImg, 0, 0);
    paintEyes(ctx, canvas.width / GUIDE_REF.w, canvas.height / GUIDE_REF.h);
  }

  function setHero(change) {
    for (var k in change) heroState[k] = change[k];
    heroCanvases.forEach(paintHero);
  }

  var REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function startHeroAnimation() {
    if (REDUCED) return;
    (function blinkLoop() {
      setTimeout(function () {
        setHero({ blink: true });
        setTimeout(function () { setHero({ blink: false }); blinkLoop(); }, 140);
      }, 2200 + Math.random() * 2800);
    })();
    (function lookLoop() {
      setTimeout(function () {
        setHero({ look: Math.random() < 0.5 ? -1 : 1 });
        setTimeout(function () { setHero({ look: 0 }); lookLoop(); }, 900 + Math.random() * 700);
      }, 3000 + Math.random() * 3500);
    })();
  }

  function initHero() {
    heroCanvases = [byId("heroCanvas"), byId("bootHero")];
    var img = new Image();
    img.onload = function () {
      guideImg = img;
      heroCanvases.forEach(paintHero);
      startHeroAnimation();
    };
    img.onerror = function () {
      heroCanvases.forEach(function (c) { c.style.display = "none"; });
    };
    img.src = GUIDE_SRC;
  }

  // ---------- boot-up intro ----------
  var BOOT_LINES = [
    "WELCOME TO PROJECT WORLD.",
    "EVERY ISLAND IS A PROJECT I BUILT.",
    "PRESS START TO BEGIN."
  ];

  function runBoot() {
    var boot = byId("boot"), text = byId("bootText"), bar = byId("loadbar");
    var start = byId("startBtn"), skip = byId("skipBtn");
    var locked = [byId("pins"), byId("hero"), document.querySelector(".legend")];
    locked.forEach(function (el) { if (el) el.inert = true; });

    var BLOCKS = 8, lit = 0, typed = false, loaded = false, finished = false;
    for (var i = 0; i < BLOCKS; i++) bar.appendChild(document.createElement("span"));

    function ready() {
      if (typed && loaded && !finished) {
        start.hidden = false;
        skip.hidden = true;
        start.focus();
      }
    }

    function begin() {
      if (finished) return;
      finished = true;
      document.removeEventListener("keydown", onKey);
      locked.forEach(function (el) { if (el) el.inert = false; });
      boot.classList.add("done");
      setTimeout(function () { boot.hidden = true; }, REDUCED ? 0 : 500);
      setTimeout(speak, REDUCED ? 100 : 800);
    }

    function onKey(e) {
      if ((e.key === "Enter" || e.key === " ") && !start.hidden) { e.preventDefault(); begin(); }
    }

    start.addEventListener("click", begin);
    skip.addEventListener("click", begin);
    document.addEventListener("keydown", onKey);

    if (REDUCED) {
      text.textContent = BOOT_LINES.join("\n");
      Array.prototype.forEach.call(bar.children, function (b) { b.className = "on"; });
      typed = loaded = true;
      ready();
      return;
    }

    var lineIdx = 0, charIdx = 0;
    function typeNext() {
      if (finished) return;
      if (lineIdx >= BOOT_LINES.length) { typed = true; ready(); return; }
      var line = BOOT_LINES[lineIdx];
      charIdx++;
      text.textContent = BOOT_LINES.slice(0, lineIdx).concat(line.slice(0, charIdx)).join("\n");
      if (charIdx >= line.length) { lineIdx++; charIdx = 0; setTimeout(typeNext, 380); }
      else setTimeout(typeNext, 38);
    }
    setTimeout(typeNext, 900);

    var timer = setInterval(function () {
      if (finished) { clearInterval(timer); return; }
      if (lit < BLOCKS) { bar.children[lit].className = "on"; lit++; }
      if (lit >= BLOCKS) { clearInterval(timer); loaded = true; ready(); }
    }, 420);
  }

  // ---------- panels (card, about, help, dev log) ----------
  var lastFocus = null;
  var openPanel = null;

  function showPanel(overlayEl, cardEl, opener) {
    lastFocus = opener || document.activeElement;
    openPanel = { overlay: overlayEl, card: cardEl };
    overlayEl.hidden = false;
    cardEl.focus();
  }

  function hidePanel() {
    if (!openPanel) return;
    openPanel.overlay.hidden = true;
    openPanel = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function byId(id) { return document.getElementById(id); }

  function openCard(data, opener) {
    byId("cardKicker").textContent = data.name.toUpperCase();
    byId("cardTitle").textContent = data.title;

    var st = byId("cardStatus");
    var shipped = data.status === "shipped";
    var inProgress = data.status === "in-progress";
    var built = shipped || inProgress;
    st.textContent = shipped ? "SHIPPED" : inProgress ? "IN PROGRESS" : "IDEA - NOT BUILT YET";
    st.className = "status " + (shipped ? "shipped" : inProgress ? "in-progress" : "rumored");

    byId("cardBody").textContent = built
      ? (data.reflection || "Reflection coming soon.")
      : (data.idea || "Idea coming soon.");

    var link = byId("cardLink");
    if (built && data.link) {
      link.hidden = false;
      link.href = data.link;
      link.target = data.link === "./" ? "_self" : "_blank";
    } else {
      link.hidden = true;
    }
    showPanel(byId("overlay"), byId("card"), opener);
  }

  function openAbout(opener) {
    byId("aboutTitle").textContent = SITE.name || "About";
    var tag = byId("aboutTag");
    tag.textContent = SITE.tagline || "";
    tag.className = "status plain";

    var body = byId("aboutBody");
    body.textContent = "";
    (SITE.about || []).forEach(function (t) {
      var p = document.createElement("p");
      p.textContent = t;
      body.appendChild(p);
    });

    var row = byId("aboutLinks");
    row.textContent = "";
    (SITE.links || []).forEach(function (l) {
      var a = document.createElement("a");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      a.textContent = l.label;
      row.appendChild(a);
    });
    showPanel(byId("aboutOverlay"), byId("aboutCard"), opener);
  }

  function openHelp(opener) {
    var list = byId("helpBody");
    list.textContent = "";
    HELP.forEach(function (t) {
      var li = document.createElement("li");
      var span = document.createElement("span");
      span.textContent = t;
      li.appendChild(span);
      list.appendChild(li);
    });
    showPanel(byId("helpOverlay"), byId("helpCard"), opener);
  }

  function renderLogEntry(entry) {
    var wrap = document.createElement("section");
    wrap.className = "log-entry";

    var h = document.createElement("h3");
    h.textContent = entry.date + " | " + entry.title;
    wrap.appendChild(h);

    var ul = document.createElement("ul");
    (entry.items || []).forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
    wrap.appendChild(ul);

    if (entry.misreads && entry.misreads.length) {
      var sub = document.createElement("p");
      sub.className = "log-sub";
      sub.textContent = "WHERE THE AI MISREAD ME";
      wrap.appendChild(sub);
      var ul2 = document.createElement("ul");
      entry.misreads.forEach(function (t) {
        var li = document.createElement("li");
        li.textContent = t;
        ul2.appendChild(li);
      });
      wrap.appendChild(ul2);
    }
    return wrap;
  }

  function openDevlog(opener) {
    var body = byId("devlogBody");
    body.textContent = "";

    // Group entries into mini sections per artifact. DEVLOG is newest-first
    // overall, so each artifact's first appearance here is also its most
    // recently active round - grouping this way (instead of re-sorting)
    // keeps the most recently touched project's section on top.
    var order = [];
    var groups = {};
    DEVLOG.forEach(function (entry) {
      var key = entry.artifact || "Other";
      if (!groups[key]) { groups[key] = []; order.push(key); }
      groups[key].push(entry);
    });

    order.forEach(function (key, idx) {
      var section = document.createElement("details");
      section.className = "log-section";
      if (idx === 0) section.open = true;

      var summary = document.createElement("summary");
      summary.textContent = key + " (" + groups[key].length +
        (groups[key].length === 1 ? " entry)" : " entries)");
      section.appendChild(summary);

      var inner = document.createElement("div");
      inner.className = "log-section-body";
      groups[key].forEach(function (entry) {
        inner.appendChild(renderLogEntry(entry));
      });
      section.appendChild(inner);

      body.appendChild(section);
    });

    if (!DEVLOG.length) body.textContent = "No entries yet.";
    showPanel(byId("devlogOverlay"), byId("devlogCard"), opener);
  }

  // ---------- pins ----------
  function buildPins() {
    var host = byId("pins");
    CARDS.forEach(function (card) {
      var btn = document.createElement("button");
      btn.className = "pin";
      btn.type = "button";
      btn.style.left = card.x + "%";
      btn.style.top = card.y + "%";
      btn.setAttribute("aria-label", card.name + ": " + card.title + " (" + (card.status === "shipped" ? "shipped" : card.status === "in-progress" ? "in progress" : "idea") + ")");
      var c = document.createElement("canvas");
      c.width = 12; c.height = 12;
      drawPin(c, card.status);
      btn.appendChild(c);
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = "ARTIFACT " + card.id;
      btn.appendChild(tag);
      btn.addEventListener("click", function () { openCard(card, btn); });
      host.appendChild(btn);
    });
  }

  // ---------- drawer menu (no external links: those live in About Me) ----------
  function buildDrawer() {
    var list = byId("drawerList");
    var menuBtn = byId("menuBtn");

    function item(el) {
      var li = document.createElement("li");
      li.appendChild(el);
      list.appendChild(li);
    }
    function group(text) {
      var li = document.createElement("li");
      li.className = "group";
      li.textContent = text;
      list.appendChild(li);
    }
    function button(label, onClick) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function () { setDrawer(false); onClick(menuBtn); });
      return b;
    }

    item(button("ABOUT ME", openAbout));

    group("QUEST LOG");
    CARDS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      var dot = document.createElement("span");
      dot.className = "dot " + c.status;
      b.appendChild(dot);
      b.appendChild(document.createTextNode("ARTIFACT " + c.id));
      b.addEventListener("click", function () { setDrawer(false); openCard(c, menuBtn); });
      item(b);
    });

    group("THE SITE");
    item(button("HOW TO USE", openHelp));
    item(button("DEV LOG", openDevlog));
  }

  function setDrawer(open) {
    var d = byId("drawer");
    var b = byId("menuBtn");
    d.classList.toggle("open", open);
    d.setAttribute("aria-hidden", open ? "false" : "true");
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    var els = d.querySelectorAll("button, a");
    for (var i = 0; i < els.length; i++) els[i].tabIndex = open ? 0 : -1;
  }

  // ---------- ticker ----------
  function buildTicker() {
    var shipped = CARDS.filter(function (c) { return c.status === "shipped"; }).length;
    var parts = [
      "WELCOME TO PROJECT WORLD",
      shipped + " OF " + CARDS.length + " ARTIFACTS SHIPPED",
      "NEW ISLANDS UNLOCK AS I BUILD",
      "TAP A PIN TO VISIT"
    ];
    CARDS.forEach(function (c) {
      if (c.status === "shipped") parts.push("ARTIFACT " + c.id + " SHIPPED: " + c.title.toUpperCase());
      if (c.status === "in-progress") parts.push("ARTIFACT " + c.id + " IN PROGRESS: " + c.title.toUpperCase());
    });
    byId("ticker").textContent = parts.join("   ▪   ");
  }

  // ---------- guide chatter ----------
  var LINES = [
    "Welcome to Project World!",
    "Every pin is a project I built.",
    "Red pins are ideas. Yellow pins are in progress. Green pins are shipped!",
    "More islands unlock as the quarter goes on.",
    "Open the menu to read the dev log."
  ];
  var lineIdx = 0, bubbleTimer = null;

  function speak() {
    var b = byId("bubble");
    b.textContent = LINES[lineIdx % LINES.length];
    lineIdx++;
    b.hidden = false;
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { b.hidden = true; }, 3200);
  }

  // ---------- keyboard: focus trap ----------
  function trapTab(e, container) {
    if (e.key !== "Tab") return;
    var f = container.querySelectorAll("a[href]:not([hidden]), button");
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === container)) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  // ---------- init ----------
  function init() {
    if (SITE.title) byId("siteTitle").textContent = SITE.title;

    drawMap();
    initHero();
    buildPins();
    buildDrawer();
    setDrawer(false);
    buildTicker();

    ["closeCard", "closeAbout", "closeHelp", "closeDevlog"].forEach(function (id) {
      byId(id).addEventListener("click", hidePanel);
    });
    ["overlay", "aboutOverlay", "helpOverlay", "devlogOverlay"].forEach(function (id) {
      var el = byId(id);
      el.addEventListener("click", function (e) { if (e.target === el) hidePanel(); });
    });

    byId("menuBtn").addEventListener("click", function () {
      setDrawer(!byId("drawer").classList.contains("open"));
    });
    byId("helpBtn").addEventListener("click", function (e) { openHelp(e.currentTarget); });

    var hero = byId("hero");
    hero.addEventListener("click", speak);
    hero.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); speak(); }
    });
    runBoot();

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(drawMap, 150);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (openPanel) hidePanel();
        else if (byId("drawer").classList.contains("open")) setDrawer(false);
      }
      if (openPanel) trapTab(e, openPanel.card);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
