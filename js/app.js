/* ============================================================
   سبع سنابل — Principle page behaviour
   Renders one Principle page entirely from the shared content
   model (content/principles.js), so Arabic strings live in one
   structured, extractable place (§3, §4.3). Wires the real audio
   player and the scroll-driven signature spike (§7.6).
   ============================================================ */
(function () {
  "use strict";

  var MODEL = window.SEVEN_SPIKES;
  if (!MODEL) return;

  var LANG = MODEL.lang || "ar";
  var P = MODEL.principles["06"];
  var A = P.ar;

  /* ---- helpers ---- */
  function bind(name, value) {
    var nodes = document.querySelectorAll('[data-bind="' + name + '"]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = value == null ? "" : value;
  }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

  /* =========================================================
     1) Render text from the model
     ========================================================= */
  bind("indexAr", P.indexAr);
  bind("ordinal", A.ordinal);
  bind("title", A.title);
  bind("context", A.context);

  // root line: "جذرها: <root> · <note>"
  var rootParts = [];
  if (P.geo && P.geo.root) rootParts.push("جذرها الجغرافيّ: " + P.geo.root);
  if (P.geo && P.geo.note) rootParts.push(P.geo.note);
  var rootEl = document.querySelector('[data-bind="root"]');
  if (rootEl) {
    rootEl.innerHTML = "";
    if (P.geo && P.geo.root) {
      rootEl.appendChild(document.createTextNode("جذرها الجغرافيّ: "));
      var strong = document.createElement("strong");
      strong.textContent = P.geo.root;
      rootEl.appendChild(strong);
      if (P.geo.note) rootEl.appendChild(document.createTextNode(" · " + P.geo.note));
    }
  }

  bind("verseText", MODEL.verse[LANG].text);
  bind("verseRef", MODEL.verse[LANG].ref);

  bind("audioLabel", P.audio.ar.label);
  bind("audioTitle", P.audio.ar.title);
  bind("audioPending", P.audio.ar.pending);
  bind("transcriptLabel", P.audio.ar.transcriptLabel);

  bind("quoteText", "«" + P.quote.ar.text + "»");
  bind("quoteSource", P.quote.ar.source);

  bind("photoNote", P.photo.ar.note);
  var photoFrame = document.querySelector(".photo__frame");
  if (photoFrame && P.photo.fill) photoFrame.style.background = P.photo.fill;
  if (photoFrame && P.photo.ratio) photoFrame.style.aspectRatio = P.photo.ratio;

  bind("liveLabel", P.liveNow.ar.label);
  bind("liveNote", P.liveNow.ar.note);

  bind("backlinkLabel", P.backlink.ar.label);
  var back = document.querySelector("[data-backlink]");
  if (back) {
    if (P.backlink.href) {
      back.setAttribute("href", P.backlink.href);
    } else {
      back.setAttribute("aria-disabled", "true");
      back.setAttribute("title", "الوجهة قيد الإنشاء");
      back.addEventListener("click", function (e) { e.preventDefault(); });
    }
  }

  bind("footNote", MODEL.meta.ar.dedication + " — " + MODEL.meta.ar.org + ".");

  /* Transcript segments — his voice in the Naskh hand */
  var tBody = document.querySelector("[data-transcript-body]");
  var tWrap = document.querySelector("[data-transcript]");
  if (tBody && P.audio.transcript && P.audio.transcript.length) {
    P.audio.transcript.forEach(function (seg) {
      var p = document.createElement("p");
      p.className = "transcript__seg transcript__seg--" + seg.speaker;
      p.textContent = seg.ar;
      tBody.appendChild(p);
    });
    if (tWrap) tWrap.hidden = false; // transcript is available even before audio
  }

  /* =========================================================
     2) Audio player — real recording only, no synthetic voice.
        Pending state stays until a real file loads (§8, §10).
     ========================================================= */
  var wrap = document.querySelector("[data-audio]");
  var media = document.querySelector("[data-media]");
  var playBtn = document.querySelector("[data-play]");
  var scrub = document.querySelector("[data-scrub]");
  var fill = document.querySelector("[data-fill]");
  var curEl = document.querySelector("[data-current]");
  var durEl = document.querySelector("[data-duration]");

  function setPending(msg) {
    wrap.removeAttribute("data-state");
    if (msg) bind("audioPending", msg);
  }

  if (P.audio.src) {
    media.src = P.audio.src;
    media.addEventListener("loadedmetadata", function () {
      wrap.setAttribute("data-state", "ready");
      durEl.textContent = fmtTime(media.duration);
    });
    media.addEventListener("error", function () {
      setPending("تعذّر تحميل التسجيل الصوتيّ؛ سيُرفَق الملفّ الأصليّ لاحقًا.");
    });
  } else {
    setPending(); // default: clearly-labelled pending state
  }

  function updateProgress() {
    var ratio = media.duration ? clamp01(media.currentTime / media.duration) : 0;
    fill.style.inlineSize = (ratio * 100).toFixed(2) + "%";
    curEl.textContent = fmtTime(media.currentTime);
    if (scrub) scrub.setAttribute("aria-valuenow", Math.round(ratio * 100));
  }

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (media.paused) media.play(); else media.pause();
    });
  }
  media.addEventListener("play", function () {
    wrap.classList.add("is-playing");
    playBtn.setAttribute("aria-label", "إيقاف مؤقّت");
  });
  media.addEventListener("pause", function () {
    wrap.classList.remove("is-playing");
    playBtn.setAttribute("aria-label", "تشغيل التسجيل");
  });
  media.addEventListener("timeupdate", updateProgress);
  media.addEventListener("ended", function () {
    wrap.classList.remove("is-playing");
    media.currentTime = 0;
    updateProgress();
  });

  function seekFromClient(clientX) {
    if (!media.duration) return;
    var r = scrub.getBoundingClientRect();
    // RTL: playback start is the RIGHT edge → ratio from the right
    var ratio = clamp01((r.right - clientX) / r.width);
    media.currentTime = ratio * media.duration;
    updateProgress();
  }
  if (scrub) {
    scrub.addEventListener("click", function (e) { seekFromClient(e.clientX); });
    scrub.addEventListener("keydown", function (e) {
      if (!media.duration) return;
      var step = 5;
      // RTL: "forward in time" is visually leftward
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") { media.currentTime = Math.min(media.duration, media.currentTime + step); e.preventDefault(); }
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") { media.currentTime = Math.max(0, media.currentTime - step); e.preventDefault(); }
      else if (e.key === "Home") { media.currentTime = 0; e.preventDefault(); }
      else if (e.key === "End") { media.currentTime = media.duration; e.preventDefault(); }
      else if (e.key === " " || e.key === "Enter") { if (media.paused) media.play(); else media.pause(); e.preventDefault(); }
      updateProgress();
    });
  }

  /* =========================================================
     3) Signature spike — draw-on with scroll (§7.6).
        The ONLY motion. Full static fallback for reduced motion.
     ========================================================= */
  var rail = document.querySelector(".spike");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function applyGrowth() {
    if (!rail) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var y = window.scrollY || doc.scrollTop || 0;
    var p = max > 4 ? clamp01(y / max) : 1; // no scroll room → fully grown
    var grow = p;
    var grow2 = clamp01((p - 0.35) / 0.6);
    var crown = clamp01((p - 0.72) / 0.24);
    rail.style.setProperty("--grow", grow.toFixed(3));
    rail.style.setProperty("--grow2", grow2.toFixed(3));
    rail.style.setProperty("--crown", crown.toFixed(3));
  }

  if (rail && !reduce.matches) {
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { applyGrowth(); ticking = false; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    applyGrowth();
  }
  // If reduced motion, CSS pins the spike fully grown — nothing to do.
})();
