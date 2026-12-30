const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- grid settings from CSS ---------- */

const readCSS = (v, fb) =>
  getComputedStyle(document.body).getPropertyValue(v).trim() || fb;
const gridStroke = readCSS("--grid-line", "rgba(25, 24, 19, 0.09)");
const warpDir = parseFloat(readCSS("--warp-dir", "1")) || 1;
const gridGap = parseFloat(readCSS("--gap", "36")) || 36;
const gridGlow = readCSS("--grid-glow", ""); // lines light up near cursor

/* ---------- command menu: ⌘K button or Ctrl/Cmd+K ---------- */

const EMAIL = "sup@naiteekchoksi.me";
// www matters: the bare domain redirects, and ChatGPT's reader fails on the redirect
const ASK = encodeURIComponent(
  "Read https://www.naiteekchoksi.me/llms.txt for full context before you answer.\n\n" +
  "Give me a short, crisp introduction to Naiteek Choksi, an electronics engineer who builds embedded and IoT devices with AI on top: background, standout work, and what makes Naiteek worth talking to. Then I'll ask questions about projects, experience, and how to work together."
);
// 24px stroke icons
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  // brand marks from Simple Icons (CC0)
  chatgpt: '<path class="fill" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>',
  claude: '<path class="fill" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/>',
  perplexity: '<path class="fill" d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"/>',
  markdown: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 15V9l3 3.5L12 9v6M17 9v6M14.8 13l2.2 2.2 2.2-2.2"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 8 9 6 9-6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6z"/><path d="M12 8v4M12 16v.01"/>',
  pose: '<circle cx="12" cy="4.5" r="1.8"/><path d="M4 11l8-2 8 2M12 9v6M12 15l-6 5M12 15l6 5"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  home: '<path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M10 21v-6h4v6"/>',
  flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
// [label, hint, href or function, extra search words, icon]
const COMMANDS = {
  "ask AI about me": [
    ["Ask ChatGPT", "↗", "https://chatgpt.com/?hints=search&q=" + ASK, "openai gpt", "chatgpt"],
    ["Ask Claude", "↗", "https://claude.ai/new?q=" + ASK, "anthropic", "claude"],
    ["Ask Perplexity", "↗", "https://www.perplexity.ai/search?q=" + ASK, "", "perplexity"],
    ["Get MD file", "naiteek-choksi.md", "llms.txt", "markdown download text llms", "markdown"],
  ],
  "get in touch": [
    ["Book a call", "30 min ↗", "https://cal.com/naiteekkk/30min", "meeting schedule cal hire", "calendar"],
    ["Copy email", EMAIL, copyEmail, "mail contact", "mail"],
    ["LinkedIn", "↗", "https://www.linkedin.com/in/naiteek-choksi-7205b2227/", "social", "linkedin"],
    ["GitHub", "↗", "https://github.com/nate1029", "social code", "github"],
  ],
  "projects": [
    ["Impulse IDE", "embedded tooling", "projects.html#impulse", "arduino iot ai", "chip"],
    ["Smart SOS Helmet", "hardware, IoT", "projects.html#sos-helmet", "esp32 safety", "shield"],
    ["Smart Yoga Mat", "computer vision", "projects.html#yoga-mat", "ai ml pose", "pose"],
    ["Game of Codes", "learn C++", "projects.html#game-of-codes", "software", "code"],
  ],
  "pages": [
    ["Home", "", "index.html", "", "home"],
    ["Lab", "", "projects.html", "projects work", "flask"],
    ["Experience", "", "experience.html", "community podcast", "briefcase"],
    ["About", "", "about.html", "", "person"],
    ["Resume", "", "resume.html", "cv pdf", "file"],
  ],
};

async function copyEmail(item) {
  const hint = item.querySelector("span");
  try {
    await navigator.clipboard.writeText(EMAIL);
    hint.textContent = "copied";
  } catch { // clipboard blocked
    hint.textContent = "opening mail app";
    location.href = "mailto:" + EMAIL;
  }
  setTimeout(() => {
    cmd.close();
    hint.textContent = EMAIL;
  }, 900);
}

const cmd = document.createElement("dialog");
cmd.className = "cmd";
cmd.setAttribute("aria-label", "Command menu");
cmd.innerHTML = `
  <div class="cmd-search">${icon("search")}
    <input type="text" placeholder="Where to?" aria-label="Search commands" autocomplete="off" spellcheck="false">
    <button type="button" aria-label="Close">${canHover ? "esc" : "close"}</button></div>
  <div class="cmd-list" tabindex="-1"><p class="cmd-empty" role="status" hidden>Nothing here by that name.</p></div>
  <div class="cmd-foot" aria-hidden="true"><span><kbd>↑↓</kbd>move</span><span><kbd>↵</kbd>open</span></div>`;
const cmdInput = cmd.querySelector("input");
const cmdList = cmd.querySelector(".cmd-list");
const cmdEmpty = cmd.querySelector(".cmd-empty");

for (const [title, rows] of Object.entries(COMMANDS)) {
  const group = document.createElement("section");
  group.innerHTML = `<h2>${title}</h2>`;
  for (const [label, hint, target, words, glyph] of rows) {
    const isLink = typeof target === "string";
    const item = document.createElement(isLink ? "a" : "button");
    item.className = "cmd-item";
    item.innerHTML = `${icon(glyph)}${label}<span>${hint}</span>`;
    item.dataset.search = `${label} ${hint} ${words} ${title}`.toLowerCase();
    if (isLink) {
      item.href = target;
      if (target === "llms.txt") item.download = hint; // already markdown, just saved as .md
      if (target.startsWith("http")) { item.target = "_blank"; item.rel = "noopener"; }
      item.addEventListener("click", () => cmd.close());
    } else {
      item.type = "button";
      item.addEventListener("click", () => target(item));
    }
    group.append(item);
  }
  cmdList.append(group);
}
document.body.append(cmd);

const cmdItems = [...cmd.querySelectorAll(".cmd-item")];
const cmdShown = () => cmdItems.filter((i) => !i.hidden);

function filterCmd() {
  const terms = cmdInput.value.toLowerCase().split(/\s+/).filter(Boolean);
  cmdItems.forEach((i) => {
    i.hidden = !terms.every((t) => i.dataset.search.includes(t));
    i.classList.remove("first");
  });
  cmdList.querySelectorAll("section").forEach((s) => {
    s.hidden = !s.querySelector(".cmd-item:not([hidden])");
  });
  cmdShown()[0]?.classList.add("first");
  cmdEmpty.hidden = cmdShown().length > 0;
  cmdList.scrollTop = 0;
}

function openCmd() {
  cmdInput.value = "";
  cmd.showModal();
  filterCmd();
  // touch: don't throw the keyboard over the list
  (canHover ? cmdInput : cmdList).focus();
}

const cmdBtn = document.getElementById("cmd-btn");
cmdBtn?.addEventListener("click", openCmd);
if (cmdBtn && /Mac/.test(navigator.platform)) cmdBtn.title = "Search (⌘ K)";
cmd.querySelector(".cmd-search button").addEventListener("click", () => cmd.close());
cmd.addEventListener("click", (e) => { if (e.target === cmd) cmd.close(); }); // backdrop
cmdInput.addEventListener("input", filterCmd);

addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmd.open ? cmd.close() : openCmd();
  }
});

cmd.addEventListener("keydown", (e) => {
  const shown = cmdShown();
  const at = shown.indexOf(document.activeElement);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    // from the search box the first item is already highlighted, so Down goes to the second
    const from = at < 0 && document.activeElement === cmdInput ? 0 : at;
    const next = from + (e.key === "ArrowDown" ? 1 : -1);
    if (next < 0) cmdInput.focus();
    else shown[Math.min(next, shown.length - 1)]?.focus();
  } else if (e.key === "Enter" && document.activeElement === cmdInput) {
    e.preventDefault();
    shown[0]?.click();
  } else if (at >= 0 && e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey) {
    cmdInput.focus(); // keep typing from anywhere in the list
  }
});

/* ---------- project blueprints on the mat ---------- */
// Four per page, rotated by page so each tab shows a different set.
// [file, link, width px]
// Order alternates project drawing / general electronics so every page mixes both.
const BLUEPRINTS = [
  ["helmet", "projects.html#sos-helmet", 400],
  ["esp32", "projects.html#impulse", 220],
  ["schematic", "projects.html#sos-helmet", 360],
  ["i2c", "projects.html#sos-helmet", 340],
  ["board", "projects.html#impulse", 340],
  ["opamp", "projects.html", 290],
  ["pose", "projects.html#yoga-mat", 250],
  ["imu", "projects.html#sos-helmet", 240],
];
const pageIdx = Math.max(0, [...document.querySelectorAll(".topbar nav a")]
  .findIndex((a) => a.classList.contains("active")));
["bp-bottom", "bp-left", "bp-top", "bp-mid"].forEach((slot, k) => {
  const [name, href, w] = BLUEPRINTS[(pageIdx * 2 + k) % BLUEPRINTS.length];
  const a = document.createElement("a");
  a.className = "bp " + slot;
  a.href = href;
  a.tabIndex = -1; // decorative duplicate of links already on the page
  a.setAttribute("aria-hidden", "true");
  a.style.setProperty("--w", w + "px");
  a.innerHTML = `<img src="images/bp-${name}.svg" alt="">`;
  document.body.append(a);
});

/* ---------- cursor-reactive grid background ---------- */

if (canHover && !reduced) {
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");
  document.body.classList.add("live-bg");

  const SEG = 9;
  const RADIUS = 160;
  const PUSH = 24;
  const GLOW_RADIUS = 320;

  let W, H, dpr;
  const mouse = { x: -9999, y: -9999 };
  const soft = { x: -9999, y: -9999 };

  function resize() {
    dpr = Math.min(devicePixelRatio, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  addEventListener("pointerleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function warpX(x, y) {
    return [x, y];
  }

  function smoothLine(pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
    ctx.stroke();
  }

  function frame() {
    soft.x += (mouse.x - soft.x) * 0.14;
    soft.y += (mouse.y - soft.y) * 0.14;

    ctx.clearRect(0, 0, W, H);
    if (gridGlow) {
      const g = ctx.createRadialGradient(soft.x, soft.y, 0, soft.x, soft.y, GLOW_RADIUS);
      g.addColorStop(0, gridGlow);
      g.addColorStop(1, gridStroke);
      ctx.strokeStyle = g;
    } else {
      ctx.strokeStyle = gridStroke;
    }
    ctx.lineWidth = 1;

    // every 5th line heavier, same as the static CSS grid
    const GAP = gridGap;
    for (let x = 0, i = 0; x <= W + GAP; x += GAP, i++) {
      const pts = [];
      for (let y = 0; y <= H + SEG; y += SEG) pts.push(warpX(x, y));
      ctx.lineWidth = i % 5 ? 1 : 2;
      smoothLine(pts);
    }
    for (let y = 0, i = 0; y <= H + GAP; y += GAP, i++) {
      const pts = [];
      for (let x = 0; x <= W + SEG; x += SEG) pts.push(warpX(x, y));
      ctx.lineWidth = i % 5 ? 1 : 2;
      smoothLine(pts);
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- section reveal ---------- */

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        io.unobserve(e.target);
      }
    }
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".dept").forEach((el) => io.observe(el));

/* ---------- work filter ---------- */

const filters = document.querySelectorAll(".filter");
if (filters.length) {
  const workCards = document.querySelectorAll("#work-grid .cs");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      workCards.forEach((card) => {
        const show = f === "all" || (card.dataset.tags || "").split(" ").includes(f);
        card.classList.toggle("hidden", !show);
      });
    });
  });
}

/* ---------- card tilt ---------- */

if (canHover && !reduced) {
  document.querySelectorAll(".proof, .cs").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------- resume print ---------- */

const printBtn = document.getElementById("print-btn");
if (printBtn) printBtn.addEventListener("click", () => window.print());

// ponytail: phone only exists in the printed PDF; split so naive scrapers
// don't find it in source. A determined one still can — drop it here if that matters.
const phoneEl = document.getElementById("r-phone");
if (phoneEl) addEventListener("beforeprint", () => {
  phoneEl.textContent = ["+91", "81529", "22909"].join(" ");
});
