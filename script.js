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
  location: "City, Country",           // placeholder
  email: "hello@example.com",          // placeholder
  toolkit: ["Maya", "ZBrush", "Arnold", "Blender", "Nuke", "After Effects"],
  links: [["Vimeo", "#"], ["ArtStation", "#"], ["Instagram", "#"], ["LinkedIn", "#"]],   // placeholders
};

document.querySelectorAll("[data-site]").forEach((el) => {
  const value = SITE[el.dataset.site];
  if (typeof value === "string") el.textContent = value;
});
document.querySelectorAll(".js-email").forEach((a) => { a.href = `mailto:${SITE.email}`; });
document.querySelector(".mark")?.setAttribute("aria-label", `${SITE.name}, home`);


// ---------- Placeholder art ----------
// Only the About portrait is still a placeholder.
const svgURI = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

const portraitArt = svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
  <rect width="800" height="1000" fill="#2a2a2c"/>
  <circle cx="400" cy="400" r="150" fill="#56565a"/>
  <path d="M130 1000c0-190 120-330 270-330s270 140 270 330z" fill="#56565a"/>
</svg>`);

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
// `poster` defaults to the first still. `featured` projects also appear on the home page.
// `slug` is the anchor (work.html#slug) and the name of its folder in images/.
const PROJECTS = [
  {
    slug: "plough-fan", chapter: "animation", featured: true,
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
    slug: "calla-lily", chapter: "animation", featured: true,
    title: "Calla Lily", kind: "Look development · VFX", tag: "VFX collaboration",
    tools: ["Maya", "ZBrush", "Blender", "Nuke"],
    facts: [["Material", "Glass"], ["Inspiration", "Dale Chihuly's glass flowers"], ["Made with", "A visual effects student"]],
    story: [
      "A collaborative project with a visual effects student.",
      "My model had a complicated number of vertices, and together we still managed a great mix of shots.",
    ],
    loop: "videos/calla-lily.mp4", video: "videos/calla-lily.mp4",
    stills: shots("calla-lily", 3),
  },
  {
    slug: "flora-for-you", chapter: "animation", featured: true,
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
    slug: "rain-doll", chapter: "stills", featured: true,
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
const reelEmber = document.getElementById("reel-ember");
if (reelEmber) {
  // The hero burns through the featured projects; the corner says which one is showing and links to it
  const featured = PROJECTS.filter((p) => p.featured);
  const now = document.getElementById("hero-now");
  emberReveal(reelEmber, featured.map((p) => p.poster), {
    autoplay: 4500,
    onChange: (i) => {
      const p = featured[i];
      now.href = `work.html#${p.slug}`;
      now.querySelector(".hero__now-count").textContent = `${i + 1} / ${featured.length} · ${p.tag}`;
      now.querySelector(".hero__now-title").textContent = `${p.title} →`;
    },
  });
  const reelPlay = document.getElementById("reel-play");
  reelPlay.addEventListener("click", () => {
    openViewer([REEL ? { ...REEL, caption: "Showreel" } : { type: "video", src: null, caption: "Showreel" }], 0, reelPlay);
  });
}

const tilesEl = document.getElementById("tiles");
if (tilesEl) {
  // Every 3D project, then one tile each for the motion graphics and the 2D art
  const tiles = [
    ...PROJECTS.map((p) => ({ href: `work.html#${p.slug}`, title: p.title, kind: p.tag, img: p.poster, loop: p.loop })),
    { href: "work.html#motion", title: "Motion graphics", kind: `${MOTION.length} short pieces`, img: MOTION[0].poster, loop: MOTION[0].loop },
    { href: "work.html#art", title: "2D art & animation", kind: `${ART.length} drawings`, img: ART[1].full },
  ];
  tiles.forEach((t, i) => {
    tilesEl.insertAdjacentHTML("beforeend", `
      <a class="tile reveal" href="${t.href}" style="transition-delay:${(i % 2) * 90}ms">
        <span class="tile__media">
          <img src="${t.img}" alt="" loading="lazy">
          ${t.loop ? `<video muted loop playsinline preload="none" data-src="${t.loop}"></video><span class="tag tile__badge">Video</span>` : ""}
        </span>
        <span class="tile__meta"><span class="tile__title">${t.title}</span><span class="tile__kind">${t.kind}</span></span>
      </a>`);
  });
  playOnHover(tilesEl.querySelectorAll(".tile"));
}

// ---------- Work ----------
// Four chapters, following the old site's sections. The work comes first in every project:
//   3D Animation and 3D Stills: title, then the video or stills, then the story and facts
//   Motion Graphics: cards that play in the viewer
//   2D Art & Animation: a filterable wall
const CHAPTERS = [
  { id: "animation", title: "3D Animation", desc: "Models brought to life in Maya: a prop turntable, a VFX collaboration and a game asset." },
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
        <video class="screen__video autoplay" src="${p.loop}" muted loop playsinline preload="metadata"></video>
        <button class="btn btn--light screen__play" data-play="${p.slug}"><span class="btn__play" aria-hidden="true"></span>Watch full screen</button>
      </div>` : `<div class="reveal">${stillsHTML(p, true)}</div>`}
      <div class="project__body${film ? " project__body--film" : ""}">
        ${film
          ? `<div><div class="project__story">${p.story.map((s) => `<p>${s}</p>`).join("")}</div>${factsHTML(p)}</div>
             <div class="stills">${stillsHTML(p, false)}</div>`
          : `<div class="project__story">${p.story.map((s) => `<p>${s}</p>`).join("")}</div>${factsHTML(p)}`}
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
      openViewer([{ type: "video", src: p.video, caption: `${p.title} — ${p.kind}` }], 0, play);
    } else if (full) {
      // Open on whichever still is showing; the viewer can then step through them all
      const p = bySlug(full.dataset.full);
      const items = p.stills.map((s, k) => ({ type: "image", src: s.full, caption: `${p.title} — still ${k + 1} / ${p.stills.length}` }));
      openViewer(items, embers[p.slug].current(), full);
    } else if (pick) {
      embers[pick.closest(".project").id].go(Number(pick.dataset.still));
    } else if (clip) {
      const items = MOTION.map((m) => ({ type: m.youtube ? "youtube" : "video", src: m.youtube || m.video, caption: `${m.title} — ${m.label}` }));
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
document.getElementById("portrait")?.setAttribute("src", portraitArt);
const toolkitEl = document.getElementById("toolkit");
if (toolkitEl) toolkitEl.innerHTML = SITE.toolkit.map((t) => `<li>${t}</li>`).join("");
const socialEl = document.getElementById("social");
if (socialEl) socialEl.innerHTML = SITE.links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("");

// ---------- Inline loops (showreel and project stages) ----------
// Play while on screen, pause when off, so phones don't run every video at once
const loops = [...document.querySelectorAll("video.autoplay")].filter((v) => v.getAttribute("src"));
if (loops.length && !reduceMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
  }, { threshold: 0.25 });
  loops.forEach((v) => {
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
  about: portraitArt,
  contact: PROJECTS[3].poster,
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
