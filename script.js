/* =========================================================================
   سبع سنابل — interaction layer
   Deliberate, orchestrated motion. Full static fallback under reduced-motion.
   ========================================================================= */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* spike geometry (extracted from the official Direct Aid logo) */
  var SPIKE =
    '<svg viewBox="421.74 22.00 107.51 140.98"><g class="spike-paths">' +
    '<path d="M 485.70000000000005,46.7 A 30.0,30.0 0.0 0,1 501.56,28.0 A 30.0,30.0 0.0 0,1 489.05,71.0 A 30.0,30.0 0.0 0,1 485.7,46.71 L 485.70000000000005,46.7"/>' +
    '<path d="M 464.05000000000007,42.38 A 30.0,30.0 0.0 0,1 474.69000000000005,85.84 A 30.0,30.0 0.0 0,1 464.05000000000007,42.38"/>' +
    '<path d="M 448.52,68.0 A 30.0,30.0 0.0 0,1 459.15999999999997,111.46000000000001 A 30.0,30.0 0.0 0,1 448.52,68.0"/>' +
    '<path d="M 433.0,93.62 A 30.0,30.0 0.0 0,1 443.64,137.07 A 30.0,30.0 0.0 0,1 433.0,93.62"/>' +
    '<path d="M 446.34,153.27 A 7.72,7.72 0.0 1,1 443.73999999999995,142.66000000000003 A 7.72,7.72 0.0 0,1 446.32,153.27 L 446.34,153.27"/>' +
    '<path d="M 472.84999999999997,144.55 A 30.0,30.0 0.0 0,1 448.73999999999995,140.16000000000003 A 30.0,30.0 0.0 0,1 492.19999999999993,129.52000000000004 A 29.93,29.93 0.0 0,1 472.83,144.55 L 472.84999999999997,144.55"/>' +
    '<path d="M 488.37999999999994,118.94000000000001 A 29.92,29.92 0.0 0,1 464.2799999999999,114.55000000000001 A 30.0,30.0 0.0 0,1 507.7299999999999,103.91000000000001 A 29.91,29.91 0.0 0,1 488.36,118.94 L 488.37999999999994,118.94000000000001"/>' +
    '<path d="M 503.9,93.33 A 30.0,30.0 0.0 0,1 479.78999999999996,88.94 A 30.0,30.0 0.0 0,1 523.25,78.3 A 29.93,29.93 0.0 0,1 503.9,93.33"/>' +
    '</g></svg>';

  /* ---- Arabic-Indic numerals (the family's own digits, §6.4) ------------ */
  var AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function toAr(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return toAr(m) + ":" + toAr(s < 10 ? "0" + s : s);
  }

  /* ======================================================================
     1. The growth thread — the one signature element
     ====================================================================== */
  var col = document.querySelector(".col");
  var wrap = document.querySelector(".thread");
  var svg = document.getElementById("threadSvg");
  var line = document.getElementById("threadLine");
  var track = document.getElementById("threadTrack");
  var lineLen = 0;

  // a gently waving vertical stem, centred in the start-edge gutter
  function buildThreadPath() {
    var H = 1000, cx = 20, amp = 6, waves = 7;
    var d = "M " + cx + " 0";
    var steps = 120;
    for (var i = 1; i <= steps; i++) {
      var t = i / steps;
      var y = t * H;
      var x = cx + Math.sin(t * Math.PI * waves) * amp * (0.35 + 0.65 * t);
      d += " L " + x.toFixed(2) + " " + y.toFixed(2);
    }
    line.setAttribute("d", d);
    track.setAttribute("d", d);
    lineLen = line.getTotalLength();
    line.style.strokeDasharray = lineLen;
    line.style.strokeDashoffset = reduce ? 0 : lineLen;
  }

  function drawThread() {
    if (reduce || !lineLen) return;
    var rect = col.getBoundingClientRect();
    var vh = window.innerHeight;
    // progress of the reading position through the article
    var p = (vh * 0.55 - rect.top) / rect.height;
    p = Math.max(0, Math.min(1, p));
    line.style.strokeDashoffset = lineLen * (1 - p);
  }

  /* ======================================================================
     2. Budding leaf-nodes + section reveals
     ====================================================================== */
  var nodes = [];
  function placeNodes() {
    // clear previous (on resize)
    nodes.forEach(function (n) { n.el.remove(); });
    nodes = [];
    var sections = document.querySelectorAll("[data-node]");
    sections.forEach(function (sec) {
      var n = document.createElement("div");
      n.className = "node" + (reduce ? " is-budded" : "");
      n.setAttribute("aria-hidden", "true");
      n.innerHTML = SPIKE;
      n.style.top = (sec.offsetTop) + "px";
      col.appendChild(n);
      nodes.push({ el: n, sec: sec });
    });
  }

  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          var m = nodes.find(function (n) { return n.sec === e.target; });
          if (m) m.el.classList.add("is-budded");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (s) { io.observe(s); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (s) { s.classList.add("is-in"); });
  }

  /* ======================================================================
     3. Custom audio player (RTL) — real recording only, no synthetic voice
     ====================================================================== */
  var ev = document.getElementById("evidence");
  var audio = document.getElementById("audio");
  var playBtn = document.getElementById("playBtn");
  var scrub = document.getElementById("scrub");
  var fill = document.getElementById("scrubFill");
  var tCur = document.getElementById("tCur");
  var tDur = document.getElementById("tDur");

  function markUnavailable() {
    ev.classList.remove("is-playing");
    ev.classList.add("is-unavailable");
    document.body.classList.remove("audio-live");
    playBtn.setAttribute("aria-disabled", "true");
    playBtn.setAttribute("aria-label", "التسجيل غير متوفّر بعد");
  }

  // If the real file is missing, degrade honestly (never substitute audio).
  audio.addEventListener("error", markUnavailable);
  audio.addEventListener("loadedmetadata", function () {
    if (!isFinite(audio.duration) || audio.duration === 0) { markUnavailable(); return; }
    tDur.textContent = fmt(audio.duration);
    scrub.setAttribute("aria-valuemax", "100");
  });

  function playing(on) {
    ev.classList.toggle("is-playing", on);
    document.body.classList.toggle("audio-live", on);
    playBtn.setAttribute("aria-pressed", on ? "true" : "false");
    playBtn.setAttribute("aria-label", on ? "إيقاف مؤقّت" : "تشغيل التسجيل");
  }

  playBtn.addEventListener("click", function () {
    if (ev.classList.contains("is-unavailable")) return;
    if (audio.paused) { audio.play().catch(markUnavailable); }
    else { audio.pause(); }
  });
  audio.addEventListener("play", function () { playing(true); });
  audio.addEventListener("pause", function () { playing(false); });
  audio.addEventListener("ended", function () { playing(false); fill.style.width = "0%"; });
  audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;
    var p = audio.currentTime / audio.duration;
    fill.style.width = (p * 100) + "%";
    tCur.textContent = fmt(audio.currentTime);
    scrub.setAttribute("aria-valuenow", Math.round(p * 100));
  });

  function seekFromEvent(clientX) {
    if (ev.classList.contains("is-unavailable") || !audio.duration) return;
    var r = scrub.getBoundingClientRect();
    // RTL: the track fills from the right edge
    var ratio = (r.right - clientX) / r.width;
    ratio = Math.max(0, Math.min(1, ratio));
    audio.currentTime = ratio * audio.duration;
  }
  scrub.addEventListener("click", function (e) { seekFromEvent(e.clientX); });
  scrub.addEventListener("keydown", function (e) {
    if (ev.classList.contains("is-unavailable") || !audio.duration) return;
    var step = audio.duration * 0.05;
    if (e.key === "ArrowRight") { audio.currentTime = Math.max(0, audio.currentTime - step); e.preventDefault(); }
    if (e.key === "ArrowLeft") { audio.currentTime = Math.min(audio.duration, audio.currentTime + step); e.preventDefault(); }
  });

  /* ======================================================================
     4. Wire up + resize handling
     ====================================================================== */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { drawThread(); ticking = false; });
  }

  function layout() { buildThreadPath(); placeNodes(); drawThread(); }

  window.addEventListener("load", layout);
  layout();
  if (!reduce) {
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(layout, 150);
  });
})();
