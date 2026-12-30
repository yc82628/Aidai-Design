document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;
const page = document.body.dataset.page;

// =========================================================================
// SITE: the artist's details. Change these (and the colours and fonts at the
// top of styles.css) to make this site for someone else. Any element marked
// data-site="key" in the HTML shows SITE[key].
// =========================================================================
const SITE = {
  name: "Aidai",                       // short name: corner mark, links
  fullName: "Aidai Seidahmatova",
  role: "3D artist & animator",
  intro: "Modelling, look development and animation in Maya, with motion graphics and illustration alongside.",
  summary: "Aidai is a 3D artist and animator working across modelling, look development, motion graphics and illustration.",
  bio: "I'm a 3D artist and animator. I model and light in Maya and ZBrush, make short animations, composite in After Effects, and draw whenever I can.",
  disciplines: "3D animation · Motion graphics · 2D art",
  location: "",                        // e.g. "London, UK". Hidden while empty.
  email: "",                           // her real address. While empty, the email and enquiry button are hidden
                                       // and the Work with page points to her LinkedIn instead.
  toolkit: ["Maya", "ZBrush", "Arnold", "Blender", "Nuke", "After Effects"],
  // Social profiles, shown as icons in the footer, on Upcoming and on Work with.
  // To show Instagram too, add ["Instagram", "https://www.instagram.com/handle/"] (its icon is ready in ICONS).
  links: [["LinkedIn", "https://www.linkedin.com/in/aidai-seidahmatova-241849247/"]],
  // The home page intro, under her name
  hello: "I model, texture and animate in Maya and ZBrush, and make motion graphics and 2D illustration alongside.",
  // Her picture on the home page and About: a photo, portrait shaped and at least 1200px tall, e.g. "images/aidai.webp".
  portrait: "",
  // Until there's a photo, one of her renders stands in (never a generic silhouette).
  standIn: { src: "images/rain-doll/3.webp", caption: "Rain Doll, 3D render" },
  // Or an animated avatar on the home page: a short looping video, e.g. "videos/avatar.mp4". Shown over the photo.
  avatar: "",
  // Her logo in the top bar (images/logo.png), and a light version for the dark Work with page.
  // Leave logo empty ("") to show her name in text instead.
  logo: "images/logo.png",
  logoLight: "images/logo-light.png",
  // A short status on the Work with page, in her words, e.g. "Open to studio roles". Hidden while empty.
  availability: "",
  // About page. Each entry is [place, detail], e.g. ["Studio name", "3D artist · 2025"]. A list hides while empty.
  experience: [],
  education: [],
};

document.querySelectorAll("[data-site]").forEach((el) => {
  const value = SITE[el.dataset.site];
  if (typeof value === "string") el.textContent = value;
});
document.querySelectorAll(".js-email").forEach((a) => { a.href = `mailto:${SITE.email}`; });
// No real email yet: hide the address and the enquiry button rather than show a made-up one
if (!SITE.email) document.querySelectorAll(".js-email, #enquire").forEach((el) => el.remove());
const markEl = document.querySelector(".mark");
if (markEl) {
  markEl.setAttribute("aria-label", `${SITE.name}, home`);
  if (SITE.logo) {
    const src = page === "connect" && SITE.logoLight ? SITE.logoLight : SITE.logo;
    markEl.innerHTML = `<img src="${src}" alt="" width="54" height="52">`;
    markEl.classList.add("mark--logo");
  }
}


// ---------- Placeholder art ----------
// The stand-in portrait, shown until SITE.portrait is set.
const svgURI = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

const portraitArt = svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
  <defs><radialGradient id="g" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="#3a302a"/><stop offset="1" stop-color="#1c1b19"/></radialGradient></defs>
  <rect width="800" height="1000" fill="url(#g)"/>
  <circle cx="400" cy="400" r="138" fill="#4a3f37"/>
  <path d="M150 1000c0-180 112-316 250-316s250 136 250 316z" fill="#4a3f37"/>
</svg>`);
const portraitSrc = SITE.portrait || SITE.standIn?.src || portraitArt;
const portraitAlt = SITE.portrait ? SITE.fullName : SITE.standIn?.caption || "";

// ---------- Media ----------
// Aidai's files live in images/ and videos/ (copied from the old Wix site).
// Every still has a full image (1.webp) and a small thumbnail beside it (1-thumb.webp).
const shot = (folder, name) => ({ full: `images/${folder}/${name}.webp`, thumb: `images/${folder}/${name}-thumb.webp` });
const shots = (folder, count) => Array.from({ length: count }, (_, i) => shot(folder, i + 1));

// ---------- Showreel ----------
// The reel on YouTube. Use { type: "video", src: "videos/showreel.mp4" } for a file instead.
const REEL = { type: "youtube", src: "oyo0PZplCwE" };

// ---------- Projects (3D animation and 3D stills) ----------
// Each one gets a spread on the Work page: title page with the story and facts,
// the video on a black stage (if it has one), then its stills as an Ember Reveal with a strip.
// `poster` defaults to the first still. A `journey` gives the project a "How it was made" page (process.html?piece=slug).
// `slug` is the anchor (work.html#slug) and the name of its folder in images/.
const PROJECTS = [
  {
    slug: "plough-fan", chapter: "animation",
    title: "Plough Fan", kind: "Prop design · Turntable", tag: "Prop design",
    tools: ["Maya"], facts: [["Material", "Wood"]],
    story: [
      "The idea circles around the Stone Age, when farming was just becoming a new thing and our ancestors started inventing tools to help with everyday tasks.",
      "I took two inventions from that era and combined them into one smart working object for farmers.",
    ],
    poster: "images/plough-fan/poster.webp", loop: "videos/plough-fan.mp4", video: "videos/plough-fan.mp4",
    stills: shots("plough-fan", 3),
  },
  {
    slug: "calla-lily", chapter: "animation",
    title: "Calla Lily", kind: "Look development · VFX", tag: "VFX collaboration",
    tools: ["Maya", "ZBrush", "Blender", "Nuke"],
    facts: [["Material", "Glass"], ["Inspiration", "Dale Chihuly's glass flowers"], ["Made with", "A visual effects student"]],
    story: [
      "A collaborative project with a visual effects student.",
      "My model had a complicated number of vertices, and together we still managed a great mix of shots.",
    ],
    loop: "videos/calla-lily.mp4", video: "videos/calla-lily.mp4",
    from: 2,   // the film opens on white: loops start 2 seconds in
    stills: shots("calla-lily", 3),
    // How it was made: its own page (process.html?piece=calla-lily), opened from the canvas and the Work page.
    // How the piece came together,
    // step by step, in Aidai's words. Each step takes an `img` or a `video`.
    // Sketches, early tests and the attempts that didn't work belong here too: add them as steps.
    journey: {
      title: "How <em>Calla Lily</em> came together",
      intro: "From glass flowers to a short film, made together with a visual effects student.",
      steps: [
        { label: "Inspiration", title: "Glass flowers", text: "The idea came from Dale Chihuly's glass flowers: a calla lily, made of glass.", img: "images/calla-lily/2.webp" },
        { label: "The model", title: "Modelling the lily", text: "I modelled the flower in Maya and ZBrush. My model ended up with a complicated number of vertices.", tools: ["Maya", "ZBrush"], img: "images/calla-lily/1.webp" },
        { label: "Working together", title: "Working with a VFX student", text: "A collaborative project with a visual effects student. Even with the heavy model, together we still managed a great mix of shots.", tools: ["Blender", "Nuke"], img: "images/calla-lily/3.webp" },
        { label: "The result", title: "The finished film", text: "", video: "videos/calla-lily.mp4", wide: true },
      ],
    },
  },
  {
    slug: "flora-for-you", chapter: "animation",
    title: "Flora for You", kind: "Game environment asset", tag: "Game asset",
    tools: ["Maya"], facts: [["For", "A Bone To Pick, a game by Sam Roe"], ["Setting", "A New York street in the 80s"]],
    story: [
      "A building asset for my lecturer Sam Roe's game, A Bone To Pick.",
      "A flower shop with everything it needs to brighten up one of New York's best streets in the 80s.",
    ],
    poster: "images/flora-for-you/poster.webp", loop: "videos/flora-for-you.mp4", video: "videos/flora-for-you.mp4",
    stills: shots("flora-for-you", 3),
  },
  {
    slug: "rain-doll", chapter: "stills",
    title: "Rain Doll", kind: "Teru teru bōzu · Still renders", tag: "Still renders",
    tools: ["Maya"], facts: [["Textures", "Cotton, rain on a window"]],
    story: [
      "A small traditional handmade doll that originated in Japan's Edo period.",
      "It's usually made of cloth or paper and hung on rainy days to bring good weather.",
    ],
    stills: shots("rain-doll", 5),
  },
  {
    slug: "rooms", chapter: "stills",
    title: "Rooms", kind: "Interiors · Material study", tag: "Look development",
    tools: ["Maya"], facts: [["Focus", "aiStandardSurface materials in Hypershade"]],
    story: [
      "One of my practice projects on the ai Standard Surface shader.",
      "It led me to build a few rooms and unlock some new knowledge about materials in Hypershade.",
    ],
    stills: shots("rooms", 5),
  },
  {
    slug: "japanese-mask", chapter: "stills",
    title: "Japanese Mask", kind: "Digital sculpture", tag: "Sculpture",
    tools: ["ZBrush"], facts: [],
    story: [
      "Japanese samurai wore a variety of masks. The somen covers the whole face. The menpo is a half mask that covers the face from the nose to the chin, and the hanbō covers only the area between the nose and the chin.",
    ],
    stills: shots("japanese-mask", 2),
  },
].map((p) => ({ ...p, poster: p.poster || p.stills[0].full }));

// ---------- Motion graphics ----------
// Short pieces shown as cards. `youtube` is a video id; `video` is a file.
const MOTION = [
  {
    slug: "after-effects", label: "Mission", title: "Get to Know After Effects", tools: ["After Effects"],
    story: ["A few text effects, tried out to learn how to use them in future work."],
    poster: "images/motion/after-effects.webp", loop: "videos/after-effects.mp4", video: "videos/after-effects.mp4",
  },
  {
    slug: "dark-journey", label: "Vision", title: "Dark Journey", tools: ["After Effects"],
    story: ["A quick animation about a tiny fear of mine. Whenever I ride the Tube, I fear that something might touch the train's windows from the darkness."],
    youtube: "Vcnk0Xoacug",
  },
  {
    slug: "rain-in-forest", label: "Simulation", title: "Rain in the Forest", tools: ["After Effects"],
    story: ["I'm interested in simulations and love the FX tabs in After Effects: quick and easy. (Trying that in 3D, Maya would definitely crash midway.)"],
    youtube: "qg9DoN8bWNM",
  },
  {
    slug: "apple", label: "Memory", title: "Apple", tools: ["Maya", "After Effects"],
    story: [
      "In winter I always had warm homemade juice made from dried apples and pears. Thinking back, I imagine an apple falling right into a cup and turning soft, steaming because it's hot while outside it's cold and snowy.",
      "The fall was animated in 3D; the snow was done in After Effects.",
    ],
    youtube: "jh3Yw1VKVCY",
  },
].map((m) => ({ ...m, poster: m.poster || `https://i.ytimg.com/vi/${m.youtube}/hqdefault.jpg` }));

// ---------- 2D art and animation ----------
// A filterable wall: images/art/01.webp, 02.webp… in this order. `tag` sets which filter shows it.
const ART = [
  "Illustration", "Illustration", "Characters", "Illustration", "Animation", "Characters", "Illustration", "Illustration",
  "Characters", "Storyboards", "Illustration", "Illustration", "Characters", "Studies", "Illustration", "Studies",
  "Illustration", "Characters", "Studies", "Illustration", "Storyboards", "Characters", "Animation",
].map((tag, i) => {
  const name = String(i + 1).padStart(2, "0");
  return name === "05"   // an animated GIF: shown as it is
    ? { tag, full: "images/art/05.gif", thumb: "images/art/05.gif" }
    : { tag, ...shot("art", name) };
});

document.querySelectorAll(".js-year").forEach((el) => { el.textContent = new Date().getFullYear(); });

// ---------- Viewer (videos, YouTube and stills) ----------
const viewer = document.getElementById("viewer");
let viewerItems = [];
let viewerIndex = 0;
let viewerOpener = null;

function showItem(i) {
  const img = document.getElementById("viewer-img");
  const video = document.getElementById("viewer-video");
  const empty = document.getElementById("viewer-empty");
  let embed = viewer.querySelector(".viewer__embed");
  viewerIndex = (i + viewerItems.length) % viewerItems.length;
  const item = viewerItems[viewerIndex];
  video.pause();
  document.getElementById("viewer-cap").textContent = item.caption;
  img.hidden = item.type !== "image";
  video.hidden = item.type !== "video" || !item.src;
  empty.hidden = item.type !== "video" || Boolean(item.src);
  if (item.type === "youtube") {
    if (!embed) {
      embed = document.createElement("iframe");
      embed.className = "viewer__embed";
      embed.title = "Video player";
      embed.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      embed.allowFullscreen = true;
      embed.referrerPolicy = "strict-origin-when-cross-origin";
      viewer.querySelector(".viewer__frame").appendChild(embed);
    }
    embed.hidden = false;
    embed.src = `https://www.youtube-nocookie.com/embed/${item.src}?autoplay=1&rel=0&playsinline=1`;
  } else if (embed) {
    embed.hidden = true;
    embed.removeAttribute("src");
  }
  if (item.type === "image") {
    img.src = item.src;
    img.alt = item.caption;
    img.classList.remove("is-swapping");
    void img.offsetWidth; // restart the fade-in
    img.classList.add("is-swapping");
  } else if (item.type === "video" && item.src) {
    video.src = item.src;
    video.play().catch(() => {});
  }
}

function openViewer(items, index, from) {
  if (!viewer) return;
  viewerItems = items;
  viewerOpener = from;
  viewer.querySelectorAll(".viewer__nav").forEach((b) => { b.hidden = items.length < 2; });
  showItem(index);
  viewer.hidden = false;
  document.body.classList.add("no-scroll");
  viewer.querySelector(".viewer__close").focus();
}

function closeViewer() {
  const video = document.getElementById("viewer-video");
  video.pause();
  video.removeAttribute("src");
  video.load();
  viewer.querySelector(".viewer__embed")?.removeAttribute("src");   // stops YouTube
  viewer.hidden = true;
  document.body.classList.remove("no-scroll");
  viewerOpener?.focus();
}

if (viewer) {
  viewer.querySelector(".viewer__close").addEventListener("click", closeViewer);
  viewer.querySelector(".viewer__nav--prev").addEventListener("click", () => showItem(viewerIndex - 1));
  viewer.querySelector(".viewer__nav--next").addEventListener("click", () => showItem(viewerIndex + 1));
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });

  // Swipe left / right on touch screens
  let touchX = null;
  viewer.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener("touchend", (e) => {
    if (touchX === null || viewerItems.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showItem(viewerIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });
}

// ---------- Ember Reveal ----------
// A burning hole spreads from where you click, revealing the next image.
// With a mouse, a small smouldering hole follows the cursor and lets you peek at the
// next image through it; clicking sets it alight from that spot.
// Burns once by itself the first time it scrolls into view, so visitors discover it;
// with `autoplay` (ms) it keeps burning to the next image on its own while on screen
// (paused while the cursor is over it).
// Used for the home showreel panel and each project's stills on the Work page.

// Run onFrame every animation frame, but only while el is on screen
function whileVisible(el, onFrame) {
  let visible = false;
  let raf = 0;
  const tick = (t) => {
    onFrame(t);
    raf = visible ? requestAnimationFrame(tick) : 0;
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(el);
}

function loadImg(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);   // a missing image is skipped, not fatal
    img.src = src;
  });
}

function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  return { w: canvas.width, h: canvas.height, dpr };
}

// "cover" fills the frame (cropping); "contain" shows the whole image on the stage colour
function drawFit(ctx, img, w, h, fit = "cover", bg = "#141413") {
  const k = (fit === "contain" ? Math.min : Math.max)(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
  if (fit === "contain") {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

function emberReveal(stage, srcs, { autoplay = 0, fit = "cover", onChange = null } = {}) {
  const canvas = stage.querySelector("canvas");
  const count = stage.querySelector(".ember__count");
  const ctx = canvas.getContext("2d");
  const DURATION = 1900;
  const PEEK = 0.11;   // peek hole radius, as a share of the panel's shorter side
  const phase = [Math.random() * 6, Math.random() * 6, Math.random() * 6];
  const embers = [];
  let imgs = [];
  let size = fitCanvas(canvas);
  let current = 0;
  let burn = null;   // { x, y, r0, to, start }
  let autoBurned = false;
  let lastBurnEnd = 0;
  // the cursor (in canvas pixels) and the peek hole that trails it
  const pointer = { x: 0, y: 0, inside: false };
  const peek = { x: 0, y: 0, r: 0 };

  const radiusAt = (a, r, t) => r * (1
    + 0.16 * Math.sin(a * 3 + phase[0] + t * 1.3)
    + 0.09 * Math.sin(a * 7 + phase[1] - t * 2.1)
    + 0.05 * Math.sin(a * 13 + phase[2] + t * 3.7));

  function holePath(cx, cy, r, t) {
    ctx.beginPath();
    for (let k = 0; k <= 72; k++) {
      const a = (k / 72) * Math.PI * 2;
      const rr = Math.max(0, radiusAt(a, r, t));
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
  }

  // Charred band, then the glowing edge (thinner on a small hole)
  function drawRim(cx, cy, r, t) {
    const { dpr } = size;
    const s = Math.min(1, r / (60 * dpr) + 0.35);
    holePath(cx, cy, r, t);
    ctx.lineJoin = "round";
    ctx.lineWidth = 26 * dpr * s;
    ctx.strokeStyle = "rgba(25, 12, 6, .55)";
    ctx.stroke();
    ctx.save();
    ctx.shadowBlur = 28 * dpr * s;
    ctx.shadowColor = "rgba(255, 110, 20, .95)";
    ctx.lineWidth = 10 * dpr * s;
    ctx.strokeStyle = "rgba(255, 120, 30, .55)";
    ctx.stroke();
    ctx.restore();
    ctx.lineWidth = 2.5 * dpr;
    ctx.strokeStyle = "#ffd98a";
    ctx.stroke();
  }

  // Sparks lifting off the edge of a hole
  function shed(cx, cy, r, t, n) {
    const { dpr } = size;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      const rr = radiusAt(a, r, t);
      embers.push({ x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, vx: (Math.random() - 0.5) * dpr, vy: -(0.6 + Math.random() * 1.6) * dpr, life: 1 });
    }
  }

  const bg = getComputedStyle(stage).backgroundColor;
  const paint = (img) => drawFit(ctx, img, size.w, size.h, fit, bg);
  const updateCount = () => {
    if (count) count.textContent = `${current + 1} / ${imgs.length || srcs.length}`;
    onChange?.(current);
  };
  const after = () => (current + 1) % imgs.length;

  function frame(time) {
    if (!imgs.length) return;
    const { w, h, dpr } = size;
    const t = time / 1000;
    const next = imgs[burn ? burn.to : after()];
    ctx.clearRect(0, 0, w, h);

    // the peek hole eases after the cursor, and closes when it leaves or a burn starts
    const px = peek.x, py = peek.y;
    peek.x += (pointer.x - peek.x) * 0.22;
    peek.y += (pointer.y - peek.y) * 0.22;
    const peekTarget = pointer.inside && !burn ? PEEK * Math.min(w, h) : 0;
    peek.r += (peekTarget - peek.r) * 0.14;

    if (!burn || time < burn.start) {
      paint(imgs[current]);
      if (peek.r > 1) {
        ctx.save();
        holePath(peek.x, peek.y, peek.r, t);
        ctx.clip();
        paint(next);
        ctx.restore();
        drawRim(peek.x, peek.y, peek.r, t);
        // sparks fly off as it moves, plus the odd one while it sits still
        const speed = Math.hypot(peek.x - px, peek.y - py) / dpr;
        shed(peek.x, peek.y, peek.r, t, Math.min(4, Math.floor(speed / 6)) + (Math.random() < 0.25 ? 1 : 0));
      }
    } else {
      const p = Math.min((time - burn.start) / DURATION, 1);
      const r = burn.r0 + p * p * (Math.hypot(w, h) * 1.1 - burn.r0);
      paint(next);
      // current image everywhere except inside the hole
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      holePath(burn.x, burn.y, r, t);
      ctx.clip("evenodd");
      paint(imgs[current]);
      ctx.restore();
      drawRim(burn.x, burn.y, r, t);
      if (r > 4) shed(burn.x, burn.y, r, t, 6);
      if (p >= 1) {
        current = burn.to;
        burn = null;
        lastBurnEnd = time;
        updateCount();
      }
    }

    for (let k = embers.length - 1; k >= 0; k--) {
      const e = embers[k];
      e.x += e.vx;
      e.y += e.vy;
      e.life -= 0.02;
      if (e.life <= 0) { embers.splice(k, 1); continue; }
      ctx.fillStyle = `rgba(255, ${150 + 90 * e.life}, 60, ${e.life})`;
      ctx.beginPath();
      ctx.arc(e.x, e.y, 1.6 * dpr * e.life + 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // the cursor itself: a small live coal
    if (pointer.inside) {
      ctx.save();
      ctx.shadowBlur = 12 * dpr;
      ctx.shadowColor = "rgba(255, 120, 30, .9)";
      ctx.fillStyle = "#ffd98a";
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 3.5 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function burnAt(x, y, r0 = 0, to = after()) {
    if (burn || imgs.length < 2 || to === current) return;
    stage.classList.add("is-used");
    if (reduceMotion) {   // no fire: just show the image
      current = to;
      updateCount();
      return frame(performance.now());
    }
    burn = { x, y, r0, to, start: performance.now() };
    peek.r = 0;
  }

  const toCanvas = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * size.dpr, y: (e.clientY - rect.top) * size.dpr };
  };

  stage.addEventListener("click", (e) => {
    if (e.target.closest(".ember__full")) return;
    const at = toCanvas(e);
    // with a mouse, the burn grows out of the peek hole rather than from a point
    burnAt(at.x, at.y, pointer.inside ? peek.r : 0);
  });
  stage.addEventListener("keydown", (e) => {
    if (e.target !== stage || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    burnAt(size.w / 2, size.h / 2);
  });

  // Mouse and pen only: on touch screens a tap burns, as before
  if (!reduceMotion) {
    stage.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const at = toCanvas(e);
      const wasInside = pointer.inside;
      pointer.x = at.x;
      pointer.y = at.y;
      pointer.inside = !e.target.closest(".ember__full");   // normal cursor over the button
      if (pointer.inside && !wasInside) { peek.x = at.x; peek.y = at.y; }
      stage.classList.toggle("is-peeking", pointer.inside);
    });
    stage.addEventListener("pointerleave", () => {
      pointer.inside = false;
      lastBurnEnd = performance.now();   // a moment's pause before autoplay resumes
      stage.classList.remove("is-peeking");
    });
  }
  window.addEventListener("resize", () => { size = fitCanvas(canvas); frame(performance.now()); });

  updateCount();
  Promise.all(srcs.map(loadImg)).then((loaded) => {
    imgs = loaded.filter(Boolean);
    if (!imgs.length) return;
    updateCount();
    frame(0);
    whileVisible(stage, (time) => {
      if (!autoBurned && !reduceMotion) {
        autoBurned = true;
        if (imgs.length > 1) burn = { x: size.w * 0.5, y: size.h * 0.55, r0: 0, to: after(), start: time + 900 };
      } else if (autoplay && !burn && !pointer.inside && !reduceMotion && time - lastBurnEnd > autoplay) {
        // next one starts from a random spot so it doesn't feel mechanical
        burn = { x: size.w * (0.25 + Math.random() * 0.5), y: size.h * (0.3 + Math.random() * 0.4), r0: 0, to: after(), start: time };
      }
      frame(time);
    });
  });

  return {
    current: () => current,
    // burn from the centre to image i (used by the strip of thumbnails)
    go: (i) => burnAt(size.w / 2, size.h / 2, 0, i),
  };
}

// ---------- Hover loops ----------
// Tiles with a muted loop play it on hover, or while on screen on phones
function playOnHover(tiles) {
  const play = (tile) => {
    const v = tile.querySelector("video");
    if (!v || reduceMotion) return;
    if (!v.src) v.src = v.dataset.src;
    v.play().then(() => tile.classList.add("is-playing")).catch(() => {});
  };
  const stop = (tile) => {
    const v = tile.querySelector("video");
    if (!v) return;
    v.pause();
    tile.classList.remove("is-playing");
  };
  if (canHover) {
    tiles.forEach((t) => {
      t.addEventListener("mouseenter", () => play(t));
      t.addEventListener("mouseleave", () => stop(t));
    });
  } else {
    const inView = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? play(e.target) : stop(e.target)));
    }, { threshold: 0.6 });
    tiles.forEach((t) => inView.observe(t));
  }
}

// ---------- Home ----------
// An intro (her picture and who she is), then the canvas of her best pieces.
const introEl = document.getElementById("intro");
if (introEl) {
  const img = document.getElementById("intro-portrait");
  img.src = portraitSrc;
  img.alt = SITE.avatar ? SITE.fullName : portraitAlt;
  const caption = document.getElementById("intro-soon");
  if (SITE.portrait || SITE.avatar || !SITE.standIn) caption.remove();
  else caption.textContent = SITE.standIn.caption;
  if (SITE.avatar) {
    img.insertAdjacentHTML("afterend", `<video class="autoplay" src="${SITE.avatar}" muted loop playsinline preload="auto" aria-hidden="true"></video>`);
  }
  document.getElementById("intro-tools").innerHTML = SITE.toolkit.map((t) => `<li>${t}</li>`).join("");
  const reelPlay = document.getElementById("reel-play");
  reelPlay.addEventListener("click", () => {
    openViewer([REEL ? { ...REEL, caption: "Showreel" } : { type: "video", src: null, caption: "Showreel" }], 0, reelPlay);
  });
}

// ---------- How it was made (process.html) ----------
// process.html?piece=calla-lily tells that project's `journey` step by step.
// Without a piece (or an unknown one) it lists every project that has a journey.
const journeyEl = document.getElementById("journey");
if (journeyEl) {
  const slug = new URLSearchParams(location.search).get("piece");
  const p = PROJECTS.find((x) => x.slug === slug && x.journey);
  const j = p?.journey;
  if (j) {
    document.title = `How ${p.title} was made | ${SITE.fullName}`;
    document.getElementById("journey-title").innerHTML = j.title;
    document.getElementById("journey-intro").textContent = j.intro;
    const total = String(j.steps.length).padStart(2, "0");
    document.getElementById("journey-steps").innerHTML = j.steps.map((st, i) => `
      <li class="step${st.wide ? " step--wide" : ""}">
        <figure class="step__media reveal">
          ${st.video
            ? `<img src="${p.poster}" alt=""><video class="autoplay" src="${st.video}" ${p.from ? `data-from="${p.from}"` : ""} muted loop playsinline preload="metadata" aria-label="${p.title}"></video>`
            : `<img src="${st.img}" alt="${p.title}: ${st.label.toLowerCase()}" loading="lazy">`}
        </figure>
        <div class="step__body reveal">
          <span class="step__count">${String(i + 1).padStart(2, "0")} / ${total}</span>
          <p class="eyebrow step__label">${st.label}</p>
          <h3 class="step__title">${st.title}</h3>
          ${st.text ? `<p class="step__text">${st.text}</p>` : ""}
          ${st.tools?.length ? `<ul class="tags">${st.tools.map((t) => `<li>${t}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`).join("");
    // After the steps: hear it, or read more about it on the Work page
    document.getElementById("journey-steps").insertAdjacentHTML("afterend", `
      <div class="journey__end">
        ${p.video ? `<button class="btn btn--ink" id="journey-watch"><span class="btn__play" aria-hidden="true"></span>Watch with sound</button>` : ""}
        <a class="btn btn--outline" href="work.html#${p.slug}">More on ${p.title} <span aria-hidden="true">→</span></a>
      </div>`);
    const watch = document.getElementById("journey-watch");
    watch?.addEventListener("click", () => openViewer([{ type: "video", src: p.video, caption: p.title }], 0, watch));
  } else {
    const told = PROJECTS.filter((x) => x.journey);
    document.getElementById("journey-title").innerHTML = "How it was <em>made</em>";
    document.getElementById("journey-intro").textContent = told.length
      ? "The story behind each piece: the idea, the tries that didn't work, and how it came together."
      : "Stories of how each piece came together are on their way.";
    document.getElementById("journey-steps").outerHTML = `<ul class="process-list">${told.map((x) => `
      <li><a class="process-card reveal" href="process.html?piece=${x.slug}">
        <img src="${x.poster}" alt="" loading="lazy">
        <span class="process-card__title">${x.title}</span>
        <span class="process-card__kind">${x.kind}</span>
      </a></li>`).join("")}</ul>`;
  }
}

// ---------- Canvas (home page) ----------
// A wall of her best pieces under the intro. With a mouse it's a board to drag around;
// on phones and touch screens it's a strip to swipe. Clicking a piece opens it full size.
// Each entry is one piece, in order:
//   "rain-doll/2"            still 2 of a project
//   "plough-fan"             a project's poster: its loop plays on hover, its film opens on click
//   "art/04"                 a 2D piece (images/art/04.webp)
//   "motion/after-effects"   a motion graphics piece from MOTION
// Eight to twelve works best. Mix the disciplines so her range shows at a glance.
// A piece from a project with a `journey` opens its "How it was made" page instead of the full-size view.
const CANVAS = [
  "rain-doll/2", "flora-for-you", "art/04", "japanese-mask/1",
  "plough-fan", "calla-lily/2", "art/07", "rooms/1", "motion/after-effects",
  "japanese-mask/2", "art/17", "rain-doll/4", "art/08",
];

function canvasPiece(key) {
  const [a, b] = key.split("/");
  if (a === "art") {
    const art = ART[Number(b) - 1];
    return art && { title: art.tag, kind: "2D art", full: art.full, thumb: art.thumb };
  }
  if (a === "motion") {
    const m = MOTION.find((x) => x.slug === b);
    return m && {
      title: m.title, kind: "Motion graphics", full: m.poster, thumb: m.poster, loop: m.loop,
      play: m.video ? { type: "video", src: m.video } : m.youtube ? { type: "youtube", src: m.youtube } : null,
    };
  }
  const p = PROJECTS.find((x) => x.slug === a);
  const still = b && p?.stills[Number(b) - 1];
  if (!p || (b && !still)) return null;
  const story = p.journey ? `process.html?piece=${p.slug}` : null;
  return still
    ? { title: p.title, kind: p.tag, full: still.full, thumb: still.thumb, story }
    : { title: p.title, kind: p.tag, full: p.poster, thumb: p.poster, loop: p.loop, play: p.video ? { type: "video", src: p.video } : null, story };
}

const canvasStage = document.getElementById("canvas-stage");
if (canvasStage) {
  const board = document.getElementById("canvas-board");
  const pieces = CANVAS.map(canvasPiece).filter(Boolean);
  // The viewer's arrows step through the whole wall
  const viewerSet = pieces.map((p) => ({ ...(p.play || { type: "image", src: p.full }), caption: `${p.title} · ${p.kind}` }));
  board.innerHTML = pieces.map((p, i) => `
    <button class="piece${p.story ? " piece--story" : ""}" type="button" data-i="${i}" aria-label="${p.title}, ${p.kind}. ${p.story ? "See how it was made" : "View full size"}">
      <span class="piece__media">
        <img src="${p.thumb}" ${p.thumb !== p.full ? `srcset="${p.thumb} 320w, ${p.full} 1600w" sizes="(max-width: 760px) 80vw, 30vw"` : ""} alt="" draggable="false" loading="lazy">
        ${p.loop ? `<video muted loop playsinline preload="none" data-src="${p.loop}"></video><span class="tag piece__badge">Video</span>` : ""}
        ${p.story ? `<span class="tag piece__badge piece__badge--story">Process</span>` : ""}
      </span>
      <span class="piece__cap"><span class="piece__title">${p.title}</span><span class="piece__kind">${p.kind}</span>${p.story ? `<span class="piece__more">How it was made →</span>` : ""}</span>
    </button>`).join("");
  const els = [...board.querySelectorAll(".piece")];
  document.getElementById("canvas-count").textContent = `${pieces.length} selected pieces`;
  playOnHover(els);

  board.addEventListener("click", (e) => {
    const el = e.target.closest(".piece");
    if (!el || dragged) return;   // the end of a drag isn't a click
    const piece = pieces[Number(el.dataset.i)];
    if (piece.story) location.href = piece.story;
    else openViewer(viewerSet, Number(el.dataset.i), el);
  });

  // Load the full images once the canvas is close
  new IntersectionObserver(([entry], io) => {
    if (!entry.isIntersecting) return;
    board.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
    io.disconnect();
  }, { rootMargin: "800px 0px" }).observe(canvasStage);

  // ----- The board: script places each piece in staggered columns, like pictures hung on a wall -----
  const boardMode = window.matchMedia("(min-width: 761px) and (pointer: fine)");
  let ratios = pieces.map(() => 4 / 3);
  let view = { w: 0, h: 0 };    // the visible stage
  let size = { w: 0, h: 0 };    // the whole board
  const pos = { x: 0, y: 0 };   // where the board is drawn
  const target = { x: 0, y: 0 };// where it's gliding to
  let ease = 0.14;
  let raf = 0;
  let drag = null;
  let dragged = false;

  const clampTo = (v, room) => (room >= 0 ? room / 2 : Math.min(0, Math.max(room, v)));   // room: view minus board
  const draw = () => { board.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`; };
  function frame() {
    pos.x += (target.x - pos.x) * ease;
    pos.y += (target.y - pos.y) * ease;
    const done = Math.abs(target.x - pos.x) < 0.3 && Math.abs(target.y - pos.y) < 0.3;
    if (done) { pos.x = target.x; pos.y = target.y; }
    draw();
    raf = done ? 0 : requestAnimationFrame(frame);
  }
  function moveTo(x, y, instant = false) {
    target.x = clampTo(x, view.w - size.w);
    target.y = clampTo(y, view.h - size.h);
    if (instant || reduceMotion) {
      pos.x = target.x;
      pos.y = target.y;
      draw();
    } else if (!raf) {
      raf = requestAnimationFrame(frame);
    }
  }

  function layout() {
    const on = boardMode.matches;
    canvasStage.classList.toggle("is-board", on);
    document.getElementById("canvas-intro").textContent = on
      ? "Drag to look around. Click a piece to see it full size, or how it was made."
      : "Swipe to look around. Tap a piece to see it full size, or how it was made.";
    if (!on) {
      els.forEach((el) => el.removeAttribute("style"));
      board.removeAttribute("style");
      return;
    }
    // Keep the same part of the board in view when the window changes size
    const fx = size.w ? (view.w / 2 - pos.x) / size.w : 0.5;
    const fy = size.h ? (view.h / 2 - pos.y) / size.h : 0.5;
    view = { w: canvasStage.clientWidth, h: canvasStage.clientHeight };
    const cols = view.w >= 900 ? 4 : 3;
    const colW = Math.round(Math.max(240, Math.min(420, view.w * (cols === 4 ? 0.27 : 0.34))));
    const gap = Math.round(Math.max(20, view.w * 0.02));
    const pad = Math.round(view.w * 0.07);
    const stagger = [0.5, 0, 0.9, 0.2];   // each column starts a little lower or higher
    const heights = Array.from({ length: cols }, (_, c) => pad + stagger[c % stagger.length] * colW * 0.45);
    els.forEach((el, i) => {
      const c = heights.indexOf(Math.min(...heights));   // the next piece goes in the shortest column
      const h = Math.round(colW / ratios[i]);
      el.style.cssText = `left:${pad + c * (colW + gap)}px; top:${Math.round(heights[c])}px; width:${colW}px; height:${h}px`;
      heights[c] += h + gap;
    });
    size = { w: pad * 2 + cols * colW + (cols - 1) * gap, h: Math.round(Math.max(...heights) - gap + pad) };
    board.style.width = `${size.w}px`;
    board.style.height = `${size.h}px`;
    moveTo(view.w / 2 - fx * size.w, view.h / 2 - fy * size.h, true);
  }

  // Lay out once the pictures' shapes are known (from the small thumbnails)
  Promise.all(pieces.map((p) => loadImg(p.thumb))).then((imgs) => {
    ratios = imgs.map((img) => (img ? img.naturalWidth / img.naturalHeight : 4 / 3));
    els.forEach((el, i) => { el.firstElementChild.style.aspectRatio = ratios[i]; });
    layout();
    canvasStage.classList.add("is-ready");
    // The first time it comes into view the board drifts gently into place, a hint that it moves
    new IntersectionObserver(([entry], io) => {
      if (!entry.isIntersecting || !boardMode.matches || drag) return;
      io.disconnect();
      const end = { ...target };
      moveTo(end.x + view.w * 0.12, end.y + view.h * 0.12, true);
      ease = 0.045;
      moveTo(end.x, end.y);
    }, { threshold: 0.35 }).observe(canvasStage);
  });
  let resizeTimer = 0;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(layout, 150); });
  boardMode.addEventListener("change", layout);

  // Drag with the mouse; let go mid-move and it carries on a little
  canvasStage.addEventListener("pointerdown", (e) => {
    if (!canvasStage.classList.contains("is-board") || e.button !== 0) return;
    ease = 0.14;
    dragged = false;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: target.x, ty: target.y, lx: e.clientX, ly: e.clientY, lt: e.timeStamp, vx: 0, vy: 0 };
  });
  canvasStage.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!dragged) {
      if (Math.hypot(dx, dy) < 6) return;   // still a click
      dragged = true;
      canvasStage.setPointerCapture(e.pointerId);
      canvasStage.classList.add("is-dragging", "was-dragged");
    }
    const dt = Math.max(1, e.timeStamp - drag.lt);
    drag.vx = (e.clientX - drag.lx) / dt;
    drag.vy = (e.clientY - drag.ly) / dt;
    drag.lx = e.clientX;
    drag.ly = e.clientY;
    drag.lt = e.timeStamp;
    moveTo(drag.tx + dx, drag.ty + dy);
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (dragged) {
      const still = e.timeStamp - drag.lt > 90;   // held still before letting go: no throw
      if (!still) moveTo(target.x + drag.vx * 240, target.y + drag.vy * 240);
      canvasStage.classList.remove("is-dragging");
    }
    drag = null;
  };
  canvasStage.addEventListener("pointerup", endDrag);
  canvasStage.addEventListener("pointercancel", endDrag);

  // Sideways trackpad swipes (and Shift + wheel) move the board; plain scrolling still scrolls the page
  canvasStage.addEventListener("wheel", (e) => {
    if (!canvasStage.classList.contains("is-board") || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    ease = 0.14;
    moveTo(target.x - e.deltaX, target.y);
  }, { passive: false });

  // Tabbing through the pieces brings each one into view
  board.addEventListener("focusin", (e) => {
    const el = e.target.closest(".piece");
    if (!el || !canvasStage.classList.contains("is-board") || !el.matches(":focus-visible")) return;
    ease = 0.14;
    moveTo(view.w / 2 - (el.offsetLeft + el.offsetWidth / 2), view.h / 2 - (el.offsetTop + el.offsetHeight / 2));
  });
}

// ---------- Work ----------
// Four chapters, following the old site's sections. The work comes first in every project:
//   3D Animation and 3D Stills: title, then the video or stills, then the story and facts
//   Motion Graphics: cards that play in the viewer
//   2D Art & Animation: a filterable wall
const CHAPTERS = [
  { id: "animation", title: "3D Animation", desc: "Animated in Maya: a prop turntable, a VFX collaboration and a game asset." },
  { id: "stills", title: "3D Stills", desc: "Still renders. Modelling, sculpting, materials and light." },
  { id: "motion", title: "Motion Graphics", desc: "Compositing and editing in After Effects, picked up alongside 3D studies." },
  { id: "art", title: "2D Art & Animation", desc: "Illustration, character design, life studies and storyboards." },
];

const projectsEl = document.getElementById("projects");
if (projectsEl) {
  const pad = (n) => String(n).padStart(2, "0");
  const embers = {};
  const countOf = (c) => (c.id === "motion" ? MOTION.length : c.id === "art" ? ART.length : PROJECTS.filter((p) => p.chapter === c.id).length);
  document.getElementById("work-count").textContent =
    `${PROJECTS.length + MOTION.length} projects and ${ART.length} drawings, from 3D animation to illustration.`;
  document.getElementById("chapter-nav").innerHTML = CHAPTERS
    .map((c) => `<a class="pill" href="#${c.id}">${c.title} <span>${countOf(c)}</span></a>`).join("");

  const factsHTML = (p) => `<dl class="facts">${[["Software", p.tools.join(", ")], ...p.facts]
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;

  const chapterHTML = (c, i) => `
    <section class="chapter" id="${c.id}">
      <h2 class="chapter__title"><em aria-hidden="true">${pad(i + 1)}</em>${c.title}</h2>
      <p class="chapter__desc">${c.desc}</p>
    </section>`;

  const stillsHTML = (p, contain) => `
    <div class="ember${contain ? " ember--contain" : ""}" tabindex="0" role="button" aria-label="${p.title} stills: show the next one">
      <canvas aria-hidden="true"></canvas>
      <span class="ember__hint" aria-hidden="true">${canHover ? "Hover to peek, click" : "Tap"} for the next still</span>
      <span class="ember__count"></span>
      <button class="ember__full" data-full="${p.slug}">View full size</button>
    </div>
    <div class="strip" role="group" aria-label="${p.title}: pick a still">
      ${p.stills.map((s, k) => `<button data-still="${k}" aria-label="Still ${k + 1}"><img src="${s.thumb}" alt="" loading="lazy"></button>`).join("")}
    </div>`;

  // Projects with a `journey` link to their "How it was made" page
  const processLink = (p) => (p.journey
    ? `<a class="btn btn--outline project__process" href="process.html?piece=${p.slug}">How it was made <span aria-hidden="true">→</span></a>`
    : "");

  function projectHTML(p, num) {
    const film = Boolean(p.video);
    return `
      <header class="project__head">
        <h3 class="project__title"><span aria-hidden="true">${pad(num)}</span>${p.title}</h3>
        <p class="project__kind">${p.kind}</p>
      </header>
      ${film ? `
      <div class="screen reveal">
        <img class="screen__poster" src="${p.poster}" alt="${p.title}">
        <video class="screen__video autoplay" src="${p.loop}" ${p.from ? `data-from="${p.from}"` : ""} muted loop playsinline preload="metadata"></video>
        <button class="btn btn--light screen__play" data-play="${p.slug}"><span class="btn__play" aria-hidden="true"></span>Watch full screen</button>
      </div>` : `<div class="reveal">${stillsHTML(p, true)}</div>`}
      <div class="project__body${film ? " project__body--film" : ""}">
        ${film
          ? `<div><div class="project__story">${p.story.map((s) => `<p>${s}</p>`).join("")}</div>${factsHTML(p)}${processLink(p)}</div>
             <div class="stills">${stillsHTML(p, false)}</div>`
          : `<div class="project__story">${p.story.map((s) => `<p>${s}</p>`).join("")}</div>${factsHTML(p)}${processLink(p)}`}
      </div>`;
  }

  const motionHTML = (m, k) => `
    <article class="clip reveal" id="${m.slug}">
      <button class="clip__media" data-clip="${k}" aria-label="Play ${m.title}">
        <img src="${m.poster}" alt="" loading="lazy">
        ${m.loop ? `<video muted loop playsinline preload="none" data-src="${m.loop}"></video>` : ""}
        <span class="btn btn--light" aria-hidden="true"><span class="btn__play"></span>Play</span>
      </button>
      <h3 class="clip__title">${m.title}</h3>
      <div class="clip__meta"><span>${m.label}</span><span>${m.tools.join(" · ")}</span></div>
      ${m.story.map((s) => `<p>${s}</p>`).join("")}
    </article>`;

  const tags = ["All", ...["Illustration", "Characters", "Studies", "Storyboards", "Animation"].filter((t) => ART.some((a) => a.tag === t))];
  const artHTML = `
    <section class="art">
      <div class="art__filters" role="group" aria-label="Filter the drawings">
        ${tags.map((t) => `<button class="chip" data-filter="${t}" aria-pressed="${t === "All"}">${t}</button>`).join("")}
      </div>
      <div class="art__wall">
        ${ART.map((a, k) => `<button class="art__item" data-art="${k}" data-tag="${a.tag}" aria-label="${a.tag}, open"><img src="${a.thumb}" alt="" loading="lazy"><span class="tag">${a.tag}</span></button>`).join("")}
      </div>
    </section>`;

  let n = 0;
  CHAPTERS.forEach((c, i) => {
    projectsEl.insertAdjacentHTML("beforeend", chapterHTML(c, i));
    if (c.id === "art") {
      projectsEl.insertAdjacentHTML("beforeend", artHTML);
    } else if (c.id === "motion") {
      projectsEl.insertAdjacentHTML("beforeend", `<section class="motion">${MOTION.map(motionHTML).join("")}</section>`);
    } else {
      PROJECTS.filter((p) => p.chapter === c.id).forEach((p) => {
        n += 1;
        const article = document.createElement("article");
        article.className = "project";
        article.id = p.slug;
        article.innerHTML = projectHTML(p, n);
        projectsEl.appendChild(article);
        const strip = article.querySelectorAll(".strip button");
        embers[p.slug] = emberReveal(article.querySelector(".ember"), p.stills.map((s) => s.full), {
          fit: p.video ? "cover" : "contain",
          onChange: (cur) => strip.forEach((b, k) => b.setAttribute("aria-current", String(k === cur))),
        });
      });
    }
  });

  playOnHover(projectsEl.querySelectorAll(".clip"));

  // Every click on the page's work, in one place
  const bySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
  projectsEl.addEventListener("click", (e) => {
    const play = e.target.closest("[data-play]");
    const full = e.target.closest("[data-full]");
    const pick = e.target.closest("[data-still]");
    const clip = e.target.closest("[data-clip]");
    const art = e.target.closest("[data-art]");
    const chip = e.target.closest("[data-filter]");
    if (play) {
      const p = bySlug(play.dataset.play);
      openViewer([{ type: "video", src: p.video, caption: `${p.title} · ${p.kind}` }], 0, play);
    } else if (full) {
      // Open on whichever still is showing; the viewer can then step through them all
      const p = bySlug(full.dataset.full);
      const items = p.stills.map((s, k) => ({ type: "image", src: s.full, caption: `${p.title} · still ${k + 1} / ${p.stills.length}` }));
      openViewer(items, embers[p.slug].current(), full);
    } else if (pick) {
      embers[pick.closest(".project").id].go(Number(pick.dataset.still));
    } else if (clip) {
      const items = MOTION.map((m) => ({ type: m.youtube ? "youtube" : "video", src: m.youtube || m.video, caption: `${m.title} · ${m.label}` }));
      openViewer(items, Number(clip.dataset.clip), clip);
    } else if (art) {
      // Step through only the drawings the filter is showing
      const shown = [...projectsEl.querySelectorAll(".art__item:not([hidden])")];
      const items = shown.map((b) => ({ type: "image", src: ART[b.dataset.art].full, caption: ART[b.dataset.art].tag }));
      openViewer(items, shown.indexOf(art), art);
    } else if (chip) {
      const tag = chip.dataset.filter;
      projectsEl.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === chip)));
      projectsEl.querySelectorAll(".art__item").forEach((b) => { b.hidden = tag !== "All" && b.dataset.tag !== tag; });
    }
  });

  // Projects are built by this script, so the browser can't jump to work.html#slug on its own.
  // Jump now, then again once fonts and images have settled the layout.
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    const jump = () => target.scrollIntoView({ behavior: "instant", block: "start" });
    jump();
    document.fonts?.ready.then(jump);
    window.addEventListener("load", jump, { once: true });
  }
}

// ---------- About ----------
const aboutPortrait = document.getElementById("portrait");
if (aboutPortrait) {
  aboutPortrait.src = portraitSrc;
  aboutPortrait.alt = portraitAlt;
}
// Location, experience and education only show once they're filled in
if (!SITE.location) document.querySelector(".about__loc")?.remove();
[["experience", SITE.experience], ["education", SITE.education]].forEach(([id, rows]) => {
  const list = document.getElementById(id);
  if (!list) return;
  if (!rows?.length) list.parentElement.remove();
  else list.innerHTML = rows.map(([place, detail]) => `<li><span>${place}</span><span>${detail}</span></li>`).join("");
});
const toolkitEl = document.getElementById("toolkit");
if (toolkitEl) toolkitEl.innerHTML = SITE.toolkit.map((t) => `<li>${t}</li>`).join("");
// ---------- Social icons ----------
// Drawn in currentColor so they take the site's colours (ink, ember orange on hover).
// Add an icon here to offer another network in SITE.links.
const ICONS = {
  Instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor"/></svg>`,
  LinkedIn: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="3.2" fill="currentColor"/><g class="icon-cut"><circle cx="7.3" cy="7.35" r="1.85"/><rect x="5.6" y="10" width="3.4" height="8.15"/><path d="M10.6 10h2.9v1.3c.45-.8 1.3-1.5 2.55-1.5 2 0 2.75 1.3 2.75 3.4v4.95h-2.95v-4.2c0-.95-.25-1.6-1.15-1.6s-1.2.65-1.2 1.6v4.2h-2.9z"/></g></svg>`,
};
// Opens her profile in a new tab. withLabel shows the network's name beside the icon.
const socialHTML = (withLabel) => SITE.links.map(([label, href]) => `
  <li><a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${SITE.name} on ${label}" title="${label}">${ICONS[label] || ""}${withLabel ? `<span>${label}</span>` : ""}</a></li>`).join("");

// Beside the buttons in the home page intro
const introSocial = document.getElementById("intro-social");
if (introSocial) introSocial.innerHTML = socialHTML(false);

const socialEl = document.getElementById("social");
if (socialEl) {
  socialEl.classList.add("social");
  socialEl.innerHTML = socialHTML(true);
}
// Small icons at the end of every page's footer
document.querySelectorAll(".footer__links").forEach((nav) => {
  const end = document.createElement("div");
  end.className = "footer__end";
  nav.replaceWith(end);
  end.append(nav);
  end.insertAdjacentHTML("beforeend", `<ul class="social social--small" aria-label="Social">${socialHTML(false)}</ul>`);
});

// ---------- Upcoming ----------
// What she's making next, in her words. While the list is empty, Upcoming is left out of the menus.
// An entry looks like:
// { status: "progress", when: "Spring 2027", title: "Short film", text: "What it is and where it's at.", tags: ["Maya"], img: "images/…" }
// status: "progress" (in progress), "planned" or "idea". `img` (a work-in-progress still) is optional.
const UPCOMING = [
];
const STATUS = { progress: "In progress", planned: "Planned", idea: "Idea" };
if (!UPCOMING.length) {
  document.querySelectorAll('a[href="upcoming.html"]').forEach((a) => (a.closest(".backdrop__nav li") || a).remove());
  document.querySelectorAll(".backdrop__nav li > a > span:first-child").forEach((n, i) => { n.textContent = String(i + 1).padStart(2, "0"); });
  document.querySelector(".upcoming .up-list")?.insertAdjacentHTML("afterend", '<p class="up-empty">Nothing to share yet.</p>');
}
const upEl = document.getElementById("upcoming-list");
if (upEl) {
  upEl.innerHTML = UPCOMING.map((u, i) => `
    <li class="up-card reveal" style="transition-delay:${(i % 3) * 90}ms">
      ${u.img ? `<figure class="up-card__media"><img src="${u.img}" alt="" loading="lazy"></figure>` : ""}
      <div class="up-card__top"><span class="status status--${u.status}">${STATUS[u.status]}</span><span>${u.when}</span></div>
      <h2 class="up-card__title">${u.title}</h2>
      <p class="up-card__text">${u.text}</p>
      ${u.tags?.length ? `<ul class="tags">${u.tags.map((t) => `<li>${t}</li>`).join("")}</ul>` : ""}
    </li>`).join("");
}

// ---------- Work with (the business page) ----------
// What she offers, each linking back to examples on the Work page, and how working together goes.
// STEPS is how working with her goes, in her words: [title, text] pairs. The section hides while it's empty.
const SERVICES = [
  { title: "3D modelling & look development", text: "Props and objects modelled in Maya and ZBrush, with materials and lighting.", href: "work.html#stills", img: "images/rain-doll/1.webp" },
  { title: "3D animation", text: "Turntables and short animated pieces, from the model to the final render.", href: "work.html#animation", img: "images/plough-fan/poster.webp" },
  { title: "Motion graphics", text: "Short animated pieces put together in After Effects.", href: "work.html#motion", img: MOTION[0].poster },
  { title: "Illustration & 2D", text: "Drawings, character studies and storyboards.", href: "work.html#art", img: ART[1].full },
];
const STEPS = [];
const servicesEl = document.getElementById("services");
if (servicesEl) {
  servicesEl.innerHTML = SERVICES.map((sv, i) => `
    <a class="service reveal" href="${sv.href}" style="transition-delay:${(i % 4) * 80}ms">
      <img class="service__img" src="${sv.img}" alt="" loading="lazy">
      <h3 class="service__title">${sv.title}</h3>
      <p class="service__text">${sv.text}</p>
      <span class="service__link">See examples →</span>
    </a>`).join("");
  const stepsEl = document.getElementById("steps");
  if (STEPS.length) stepsEl.innerHTML = STEPS.map(([title, text]) => `<li class="reveal"><h3>${title}</h3><p>${text}</p></li>`).join("");
  else stepsEl.closest("section").remove();
  if (SITE.email) document.getElementById("enquire").href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project enquiry for ${SITE.name}`)}`;
  if (!SITE.availability) document.querySelector(".availability")?.remove();
}

// ---------- Inline loops (showreel and project stages) ----------
// Play while on screen, pause when off, so phones don't run every video at once
const loops = [...document.querySelectorAll("video.autoplay")].filter((v) => v.getAttribute("src"));
if (loops.length && !reduceMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
  }, { threshold: 0.25 });
  loops.forEach((v) => {
    // data-from="2": start (and loop back to) 2 seconds in, e.g. past a white opening
    const from = Number(v.dataset.from) || 0;
    if (from) {
      v.loop = false;
      const toStart = () => { v.currentTime = from; };
      if (v.readyState >= 1) toStart();
      else v.addEventListener("loadedmetadata", toStart, { once: true });
      v.addEventListener("ended", () => { toStart(); v.play().catch(() => {}); });
    }
    v.addEventListener("playing", () => v.classList.add("is-playing"), { once: true });
    watcher.observe(v);
  });
}

// ---------- Backdrop menu ----------
const toggle = document.querySelector(".menu-toggle");
const backdrop = document.getElementById("backdrop");
const backdropArt = backdrop.querySelector(".backdrop__art");
const toggleLabel = toggle.querySelector(".menu-toggle__label");
const MENU_ART = {
  home: PROJECTS[2].poster,
  work: PROJECTS[0].poster,
  upcoming: PROJECTS[3].poster,
  about: portraitArt,
  connect: PROJECTS[4].poster,
};

function showMenuArt(key) {
  backdropArt.style.backgroundImage = `url("${MENU_ART[key] || MENU_ART.home}")`;
  backdropArt.classList.add("is-visible");
}

function setMenu(open) {
  backdrop.classList.toggle("is-open", open);
  backdrop.setAttribute("aria-hidden", String(!open));
  toggle.setAttribute("aria-expanded", String(open));
  toggleLabel.textContent = open ? "Close" : "Menu";
  document.body.classList.toggle("no-scroll", open);
  document.body.classList.toggle("menu-open", open);
  // Opens over the current page's art, so touch screens (no hover) see it too
  if (open) showMenuArt(page);
  else backdropArt.classList.remove("is-visible");
}

toggle.addEventListener("click", () => setMenu(!backdrop.classList.contains("is-open")));

backdrop.querySelectorAll("a").forEach((link) => {
  if (link.dataset.page === page) link.setAttribute("aria-current", "page");
  link.addEventListener("mouseenter", () => showMenuArt(link.dataset.page));
  link.addEventListener("focus", () => showMenuArt(link.dataset.page));
  link.addEventListener("mouseleave", () => showMenuArt(page));
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
  if (viewer && !viewer.hidden) {
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowLeft" && viewerItems.length > 1) showItem(viewerIndex - 1);
    if (e.key === "ArrowRight" && viewerItems.length > 1) showItem(viewerIndex + 1);
  } else if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
    setMenu(false);
  }
});

// ---------- Top bar and reading progress ----------
// The current page is underlined.
const topbar = document.querySelector(".topbar");
const navPage = page === "process" ? "work" : page;   // "How it was made" pages belong to Work
topbar.querySelectorAll("a[data-page]").forEach((a) => {
  if (a.dataset.page === navPage) a.setAttribute("aria-current", "page");
});
const progress = document.createElement("div");
progress.className = "progress";
progress.setAttribute("aria-hidden", "true");
document.body.append(progress);
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleY(${max > 0 ? Math.min(1, y / max) : 0})`;
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// ---------- Scroll reveal ----------
document.querySelectorAll(".section__head, .chapter, .project__head, .project__body, .contact > *, .next__title")
  .forEach((el) => el.classList.add("reveal"));

const revealer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-in");
      revealer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));
