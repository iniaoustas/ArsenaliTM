/* =====================================================================
   EDITION SETTINGS: everything you change during the year is here.
   registrationUrl  paste the 2027 form link. Every "Register" button then opens it
   pricesConfirmed  true when the prices below are the ones of 2027: the note about 2026 goes away
   earlyUntil       e.g. "31 March 2027"
   tickets          early: "" hides the early bird card of that ticket
   ===================================================================== */
const EDITION = {
  starts: "2027-06-24T00:00:00+03:00",
  registrationUrl: "",
  pricesConfirmed: false,
  earlyUntil: "",
  tickets: [
    { name: "Individual", early: "€120", regular: "€140" },
    { name: "Couple", early: "€230", regular: "€250", earlyEach: "€115", regularEach: "€125" },
  ],
};

/* =====================================================================
   EVENTS ON THE SCHEDULE: each one is a dashed part of the line, at its own hours.
   day:       "Thu", "Fri", "Sat" or "Sun"
   from, to:  hours, from 12 (noon) to 27 (three in the morning). 24 is midnight, 25 is 01:00
   time:      the small text above the line, any words you like
   title:     the name under the line
   ===================================================================== */
const EXTRAS = [
  // { day: "Thu", from: 18, to: 21, time: "18:00", title: "Opening event" },
  { day: "Sun", from: 12, to: 14, time: "12:00", title: "Brunch and small talk" },
  { day: "Sun", from: 22, to: 27, time: "After La Cumparsita", title: "Farewell party" },
];
/* The photos of the carousel at the top */
const HERO = {
  seconds: 4,      // how long each photo stays
  zoom: 1.07,      // zoom in: the photo grows slowly up to this size. 1 = no movement
  zoomOut: 1.10,   // zoom out: it starts at this size and moves away. They take turns
  phone: { zoom: 1.16, zoomOut: 1.20 },   // the same two on a phone: the screen is small, so it needs more
  photos: [        // file, and the part of the photo to keep in view (across, down). A third number: the photo also drifts softly to the left while it zooms out, on a phone up to that point. A fourth: makes a dark photo lighter
    ["img/gallery/6%20people.jpg", "46% 20%"],
    ["img/gallery/16%20people.jpg", "45% 30%"],
    ["img/gallery/22%20people.jpg", "42% 30%", "62%"],
    ["img/gallery/15%20people.jpg", "56% 0%"],
    ["img/gallery/25%20people.jpg", "56% 60%"],
    ["img/gallery/28%20people.jpg", "52% 0%", "68%"],
    ["img/gallery/7%20people.jpg", "46% 100%"],
    ["img/gallery/26%20people.jpg", "58% 100%"],
    ["img/gallery/10%20people.jpg", "52% 0%"],
    ["img/gallery/30%20people.jpg", "78% 0%", "95%", "1.45"],
    ["img/gallery/12%20people.jpg", "42% 0%", "60%"],
    ["img/gallery/24%20people.jpg", "50% 100%"],
    ["img/gallery/20%20people.jpg", "34% 40%", "54%"],
    ["img/gallery/29%20people.jpg", "35% 0%"],
    ["img/gallery/4%20people.jpg", "52% 60%"],
    ["img/gallery/23%20people.jpg", "40% 100%", "56%"],
    ["img/gallery/11%20people.jpg", "54% 20%"],
    ["img/gallery/27%20people.jpg", "45% 100%"],
    ["img/gallery/17%20people.jpg", "60% 20%", "78%"],
  ],
};
/* The 2026 film, in the film section: silently by itself, with sound from the button */
const FILM = { file: "video/film-2026.mp4" };

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Days to go */
const togo = $("#togo");
if (togo) {
  const days = Math.ceil((new Date(EDITION.starts) - Date.now()) / 864e5);
  if (days > 0) togo.textContent = days === 1 ? "1 day to go" : `${days} days to go`;
}

/* Mobile menu */
const menuBtn = $(".menu-btn"), links = $(".links");
function menu(open) {
  links.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
  document.body.style.overflow = open ? "hidden" : "";
}
menuBtn?.addEventListener("click", () => menu(!links.classList.contains("open")));
links?.addEventListener("click", (e) => e.target.closest("a") && menu(false));
matchMedia("(min-width: 821px)").addEventListener("change", () => menu(false));

/* Close the calendar menu when clicking elsewhere */
const save = $(".save");
document.addEventListener("click", (e) => save?.open && !save.contains(e.target) && (save.open = false));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (save) save.open = false;
  if (links?.classList.contains("open")) { menu(false); menuBtn.focus(); }
});

/* Copy buttons */
$$("[data-copy]").forEach((b) => {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; }
    catch { b.textContent = "Select the text to copy it"; }
    setTimeout(() => (b.textContent = label), 2000);
  });
});

/* Gallery */
const strip = $(".strip");
if (strip) {
  const items = $$("button", strip), viewer = $(".viewer"), big = $("img", viewer);
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const move = (d) => strip.scrollBy({ left: d * strip.clientWidth * 0.75, behavior: smooth });
  $("#g-prev")?.addEventListener("click", () => move(-1));
  $("#g-next")?.addEventListener("click", () => move(1));
  let at = 0;
  const show = (i) => {
    at = (i + items.length) % items.length;
    const img = $("img", items[at]);
    big.src = img.src;
    big.alt = img.alt;
    $("p", viewer).textContent = `${at + 1} of ${items.length}`;
  };
  items.forEach((b, i) => b.addEventListener("click", () => { show(i); viewer.showModal(); }));
  $("#v-prev").addEventListener("click", () => show(at - 1));
  $("#v-next").addEventListener("click", () => show(at + 1));
  $("#v-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  viewer.addEventListener("close", () => {
    items[at].focus({ preventScroll: true });
    items[at].scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
  });
  let x0 = null;
  viewer.addEventListener("pointerdown", (e) => (x0 = e.clientX));
  viewer.addEventListener("pointerup", (e) => {
    const d = e.clientX - (x0 ?? e.clientX);
    if (Math.abs(d) > 60) show(at + (d < 0 ? 1 : -1));
    x0 = null;
  });
}

/* Photo carousel at the top: one photo melts slowly into the next. The list is in HERO */
if (document.querySelector("#slides")) {
  const box = document.querySelector("#slides"), btn = document.querySelector("#hero-pause");
  const small = matchMedia("(max-width: 820px)"), size = () => {
    const z = small.matches ? HERO.phone : HERO;
    box.style.setProperty("--zoom", z.zoom);
    box.style.setProperty("--zoom-out", z.zoomOut);
  };
  size(); small.addEventListener("change", size);
  let now = box.querySelector("img"), n = 0, timer, stopped = false, ready;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;   // the visitor asked for less movement: the photos change, without zoom
  // true when the photo is here. One that fails, or takes over 8 seconds, is left for the next round
  const arrived = (img) => new Promise((done) => {
    const ok = () => { Promise.resolve(img.decode?.()).catch(() => {}).then(() => done(true)); setTimeout(() => done(true), 700); };
    img.onload = ok; img.onerror = () => done(false); setTimeout(() => done(img.complete && img.naturalWidth > 0), 8000);
  });
  // fetches the next photo ahead of time. A missing photo is skipped at once
  const fetchNext = async () => {
    for (let k = 1; k < HERO.photos.length; k++) {
      const i = (n + k) % HERO.photos.length, [src, pos, to, light] = HERO.photos[i], img = new Image();
      img.alt = ""; img.src = src; img.style.objectPosition = pos; if (light) img.style.filter = `brightness(${light})`;
      img.style.transformOrigin = "50% " + pos.split(" ")[1];   // a head near the edge stays in the picture
      if (await arrived(img)) return { img, i, pos, to };
    }
  };
  const next = async () => {
    const mine = ready, got = await mine;
    if (stopped || mine !== ready) return;
    if (!got) { ready = fetchNext(); return wait(); }   // no photo arrived: try again in a while
    const { img, i, pos, to } = got, old = now;
    img.className = "go" + (to || !old.classList.contains("b") ? " b" : "");
    const wide = (box.clientHeight * img.naturalWidth) / img.naturalHeight, spare = wide - box.clientWidth;
    if (to && !calm && spare > box.clientWidth / 2) {   // a tall screen: there is photo to the sides, so it drifts to the side while it zooms out
      img.style.width = wide + "px"; img.style.maxWidth = "none";
      img.style.setProperty("--x1", -spare * parseFloat(pos) / 100 + "px");
      img.style.setProperty("--x2", -spare * parseFloat(to) / 100 + "px");
      img.style.transformOrigin = spare * parseFloat(pos) / 100 + box.clientWidth / 2 + "px 50%";
      img.classList.add("pan");
    } else if (to) img.style.transformOrigin = "0% " + pos.split(" ")[1];   // a wide screen: it zooms out towards the left
    box.append(img); img.offsetWidth; img.classList.add("on");
    now = img; n = i;
    setTimeout(() => old.remove(), 2000);
    ready = fetchNext(); wait();
  };
  const wait = (s = HERO.seconds) => { clearTimeout(timer); if (!stopped) timer = setTimeout(() => (document.hidden ? wait() : next()), s * 1000); };
  if (HERO.photos.length > 1) {
    now.classList.add("go");
    ready = fetchNext(); wait();
    if (btn) btn.hidden = false;
    btn?.addEventListener("click", () => {
      stopped = !stopped; box.classList.toggle("rest", stopped);
      btn.textContent = stopped ? "Play photos" : "Pause photos";
      stopped ? clearTimeout(timer) : next();
    });
  }
}

/* Film section: starts by itself, without sound (browsers allow no sound here), while it is on screen.
   "Watch with sound" plays it from the start, in the same picture. The controls are under the film, not on it */
const loop = $("#film-loop"), loopBtn = $("#film-pause"), watch = $("a[data-film]");
if (loop) {
  const pic = loop.parentElement, seek = $("#film-seek"), full = $("#film-full");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let off = false, dead = false;
  const start = () => { if (!loop.src) loop.src = FILM.file; loop.play().catch(() => {}); };
  const toggle = () => { off = !loop.paused; off ? loop.pause() : start(); };
  const drive = () => {                              // no file in the video folder: use the Drive player
    const player = document.createElement("iframe");
    player.src = watch.dataset.film;
    player.title = "The film of 2026";
    player.allow = "autoplay; fullscreen";
    $(".film-play").replaceWith(player);
  };
  const sound = (e) => {
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    if (dead) return drive();
    if (watch.classList.contains("live")) {          // second press: sound off and on
      loop.muted = !loop.muted;
      watch.textContent = loop.muted ? "Sound on" : "Sound off";
      return;
    }
    if (clip?.isConnected && !clip.paused) pause.click();
    watch.classList.add("live");
    watch.setAttribute("role", "button");
    watch.textContent = "Sound off";
    off = loop.muted = false;
    if (loop.src) loop.currentTime = 0;
    start();
    seek.hidden = false;
    full.hidden = !(pic.requestFullscreen || loop.webkitEnterFullscreen);
  };
  watch.addEventListener("click", sound);
  watch.addEventListener("keydown", (e) => { if (e.key === " " && watch.classList.contains("live")) sound(e); });
  pic.addEventListener("click", (e) => (watch.classList.contains("live") ? toggle() : sound(e)));
  loopBtn.addEventListener("click", toggle);
  loop.addEventListener("playing", () => { loop.classList.add("on"); loopBtn.hidden = false; });
  loop.addEventListener("play", () => { loopBtn.textContent = "Pause"; });
  loop.addEventListener("pause", () => { loopBtn.textContent = "Play"; });
  loop.addEventListener("error", () => {
    dead = loopBtn.hidden = seek.hidden = full.hidden = true;
    loop.remove();
    if (watch.classList.contains("live")) drive();
  });
  loop.addEventListener("timeupdate", () => { if (loop.duration && !seek.matches(":active")) seek.value = (loop.currentTime / loop.duration) * 100; });
  seek.addEventListener("input", () => { if (loop.duration) loop.currentTime = (seek.value / 100) * loop.duration; });
  full.addEventListener("click", () => (pic.requestFullscreen ? pic.requestFullscreen() : loop.webkitEnterFullscreen()));
  new IntersectionObserver(([e]) => {
    if (document.fullscreenElement === pic) return;
    if (!e.isIntersecting) return loop.pause();
    if (!off && !dead && (watch.classList.contains("live") || (!calm && !navigator.connection?.saveData))) start();
  }, { threshold: 0.35 }).observe(pic);

  /* Old film: grain, dust and fine scratches on a canvas over the film. No jumping and no flashing.
     To turn it off, set OLD_FILM to false. The sepia tone and the dark edges are in the stylesheet, under "Old film" */
  const OLD_FILM = true, veil = $("#film-grain"), c = veil.getContext("2d");
  if (!OLD_FILM) { veil.remove(); pic.classList.remove("old"); }
  else {
    const rnd = (a, b) => a + Math.random() * (b - a);
    const tiles = Array.from({ length: 5 }, () => {
      const t = document.createElement("canvas"), x = t.getContext("2d");
      t.width = t.height = 256;
      const d = x.createImageData(256, 256);
      for (let i = 0; i < d.data.length; i += 4) {
        const n = Math.random() + Math.random() - 1;   // most specks are faint, few are strong
        d.data[i] = d.data[i + 1] = d.data[i + 2] = n > 0 ? 255 : 0;
        d.data[i + 3] = Math.abs(n) * (n > 0 ? 58 : 92);
      }
      x.putImageData(d, 0, 0);
      return t;
    });
    let W = 0, H = 0, last = 0, lines = [], glow = 0;
    const frame = () => {
      c.clearRect(0, 0, W, H);
      glow += (rnd(0, 0.07) - glow) * 0.25;            // the lamp breathes, very little
      c.fillStyle = `rgba(20,8,0,${glow})`;
      c.fillRect(0, 0, W, H);
      const t = tiles[(Math.random() * tiles.length) | 0], ox = rnd(-256, 0) | 0, oy = rnd(-256, 0) | 0;
      for (let y = oy; y < H; y += 256) for (let x = ox; x < W; x += 256) c.drawImage(t, x, y);
      if (lines.length < 3 && Math.random() < 0.05) lines.push({ x: rnd(0.04, 0.96) * W, life: rnd(8, 40), a: rnd(0.1, 0.26), dark: Math.random() < 0.4 });
      lines = lines.filter((l) => l.life-- > 0);
      for (const l of lines) {
        l.x += rnd(-0.6, 0.6);
        c.fillStyle = l.dark ? `rgba(0,0,0,${l.a})` : `rgba(255,240,215,${l.a})`;
        c.fillRect(l.x, 0, 1, H);
      }
      for (let i = (rnd(0, 1) ** 3 * 7) | 0; i > 0; i--) {   // dust, and now and then a hair
        const x = rnd(0, W), y = rnd(0, H), r = rnd(0.5, 2.2);
        c.beginPath();
        if (Math.random() < 0.12) { c.strokeStyle = "rgba(15,8,4,.55)"; c.moveTo(x, y); c.quadraticCurveTo(x + rnd(-14, 14), y + rnd(-14, 14), x + rnd(-22, 22), y + rnd(-22, 22)); c.stroke(); }
        else { c.fillStyle = Math.random() < 0.6 ? "rgba(15,8,4,.6)" : "rgba(255,244,225,.55)"; c.ellipse(x, y, r, r * rnd(0.6, 1.6), 0, 0, 7); c.fill(); }
      }
    };
    new ResizeObserver(() => { W = veil.width = Math.max(1, Math.round(veil.clientWidth / 1.4)); H = veil.height = Math.max(1, Math.round(veil.clientHeight / 1.4)); frame(); }).observe(veil);
    const run = (t) => {
      if (loop.paused || !loop.isConnected) return;
      if (t - last > 80) { last = t; frame(); }        // twelve pictures a second, like an old projector
      requestAnimationFrame(run);
    };
    if (!calm) loop.addEventListener("play", () => requestAnimationFrame(run));
  }
}

/* The clicked DJ portrait travels to the DJ page */
$$("a.dj").forEach((a) => a.addEventListener("click", () => ($(".arch", a).style.viewTransitionName = "dj")));
addEventListener("pageshow", () => $$("a.dj .arch").forEach((el) => (el.style.viewTransitionName = "")));

/* DJ page: mark the current name */
const names = $$(".names a");
if (names.length) {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    const arch = $(".arch", target);
    arch.style.viewTransitionName = "dj";
    addEventListener("pagereveal", (e) => e.viewTransition?.finished.finally(() => (arch.style.viewTransitionName = "")));
  }
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting)
        names.forEach((a) => {
          const on = a.hash === "#" + e.target.id;
          on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
          if (on) a.parentElement.scrollTo({ left: a.offsetLeft - 40 });
        });
  }, { rootMargin: "-35% 0px -60%" });
  $$(".profile").forEach((p) => spy.observe(p));
}

/* Contact form: posts to the same Google Form as before */
const form = $("#gform");
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = $("button[type=submit]", form), status = $("#form-status");
  if ($("#honeypot").value) return;
  $("#fbzx").value = Date.now();
  btn.disabled = true;
  btn.textContent = "Sending";
  try {
    await fetch(form.action, { method: "POST", mode: "no-cors", body: new URLSearchParams(new FormData(form)) });
    form.reset();
    status.className = "full status";
    status.textContent = "Thanks! Your message was sent. If you don’t receive a reply within 48 hours, please contact us directly at our email.";
  } catch {
    status.className = "full status bad";
    status.textContent = "Your message was not sent. Check your connection and try again, or write to arsenalitangomarathon@gmail.com. Your text is still here.";
  }
  status.hidden = false;
  btn.disabled = false;
  btn.textContent = "Send message";
});

/* Everything with data-open stands closed and opens when it comes on screen. Out of sight it closes again */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  $$("[data-open]").forEach((el) => {
    el.classList.add("shut");
    new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.remove("shut"); }, { rootMargin: "0px 0px -28% 0px" }).observe(el);
    new IntersectionObserver(([e]) => e.isIntersecting || el.classList.add("shut")).observe(el);
  });

/* The menu bar is clear over the film and dark after it */
{ const top = () => document.body.classList.toggle("top", scrollY < 10 && !!$(".ho")); top(); addEventListener("scroll", top, { passive: true }); }

/* Countdown to the first day */
{
  const cd = $("#cd"), end = +new Date(EDITION.starts);
  const tick = () => {
    const s = Math.max(0, Math.floor((end - Date.now()) / 1000)), two = (n) => String(n).padStart(2, "0");
    const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    $$("b", cd).forEach((b) => (b.textContent = two(v[b.dataset.k])));
  };
  if (cd && end > Date.now()) { cd.hidden = false; tick(); setInterval(tick, 1000); }
}

/* Draw the events of EXTRAS on the line of their day */
EXTRAS.forEach((e) => {
  const ul = $(`.r29[data-day="${e.day}"] ul`);
  if (!ul) return;
  const li = document.createElement("li"), at = (h) => ((h - 12) / 15) * 100;
  li.className = "ex"; li.dataset.h = e.from;
  li.style.setProperty("--l", at(e.from) + "%"); li.style.setProperty("--w", at(e.to) - at(e.from) + "%");
  const up = document.createElement("div"), dn = document.createElement("div"), tm = document.createElement("p"), h4 = document.createElement("h4");
  up.className = "up"; dn.className = "dn"; tm.className = "tm"; tm.textContent = e.time; h4.textContent = e.title;
  up.append(tm); dn.append(h4); li.append(up, dn);
  ul.insertBefore(li, $$("li[data-h]", ul).find((x) => +x.dataset.h > e.from) || null);
  $(".note", ul)?.remove();
});

/* Tickets and registration */
{
  const E = EDITION, box = $("#tks"), open = !!E.registrationUrl;
  if (open && $("#reg-news")) $("#reg-news").textContent = "Registration is open";
  $$("[data-reg]").forEach((a) => { if (open) { a.href = E.registrationUrl; a.target = "_blank"; a.rel = "noopener"; } });
  $$("[data-open-reg]").forEach((el) => (el.hidden = !open));
  $$("[data-before]").forEach((el) => (el.hidden = open));
  if (box) {
    const card = (t, early) => {
      const el = document.createElement("article"), add = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls; n.textContent = text; el.append(n); return n; };
      el.className = "tk" + (early ? " early" : "");
      if (early) add("span", "rib", "Early bird");
      add("h3", "", t.name);
      add("p", "cv", "All afternoon and evening milongas");
      add("p", "pr", early ? t.early : t.regular);
      const pp = early ? t.earlyEach : t.regularEach;
      if (pp) add("p", "pp", `${pp} per person. Please register separately for each participant.`);
      add("span", "sp", "");
      const a = add("a", early ? "btn" : "btn quiet", "Register");
      a.href = open ? E.registrationUrl : "#register";
      if (open) { a.target = "_blank"; a.rel = "noopener"; }
      return el;
    };
    E.tickets.forEach((t) => t.early && box.append(card(t, true)));
    E.tickets.forEach((t) => box.append(card(t, false)));
    if (!E.pricesConfirmed) $("#tk-note").textContent = "These are the prices of 2026. The prices for 2027 will be announced before registration opens.";
    const note = [];
    note.push(E.earlyUntil ? `Early bird prices are valid until ${E.earlyUntil}. Regular rates apply afterwards.` : "Early bird prices are for a limited time. Regular rates apply afterwards.");
    $("#tk-until").textContent = note.join(" ");
  }
}

/* Navigate to the venue */
{
  const f = $("#navi");
  f?.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = new URL(f.action), from = $("#from").value.trim();
    u.searchParams.set("api", "1"); u.searchParams.set("destination", f.dataset.to);
    if (from) u.searchParams.set("origin", from);
    window.open(u, "_blank", "noopener");
  });
}

/* The logo closes the phone menu before it goes to the top */
$(".brand").addEventListener("click", () => links.classList.contains("open") && menu(false));

/* Back to top */
{ const b = $(".btt"), t = () => b.classList.toggle("on", scrollY > innerHeight); if (b) { t(); addEventListener("scroll", t, { passive: true }); } }
