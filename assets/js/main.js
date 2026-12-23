/* Paritosh Sharma · portfolio interactions. Plain JavaScript, no libraries, no network requests. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Navigation: solid on scroll, mobile menu, active link ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");
  var bar = document.getElementById("progress-bar");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("is-scrolled", y > 12);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (menu.classList.contains("is-open") && !nav.contains(e.target)) setMenu(false);
  });

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__menu a[data-section]"));
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-active", a.dataset.section === entry.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) {
      var s = document.getElementById(a.dataset.section);
      if (s) sectionObserver.observe(s);
    });
    // At the top of the page (hero visible) no menu link is active.
    var hero = document.getElementById("top");
    if (hero) sectionObserver.observe(hero);
  }

  /* ---------- Scroll reveal, number count-up, bar chart ---------- */
  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    if (reduceMotion || target === 0) { el.textContent = target.toFixed(decimals); return; }
    var start = null, duration = 1400;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    // Small stagger for siblings that appear together.
    document.querySelectorAll(".stats, .mini-grid, .skills, .timeline, .hero__text").forEach(function (group) {
      group.querySelectorAll(".reveal").forEach(function (el, i) { el.style.setProperty("--d", (i * 0.08).toFixed(2) + "s"); });
    });
    var show = function (el) {
      if (el.classList.contains("is-visible")) return;
      el.classList.add("is-visible");
      el.querySelectorAll("[data-count]").forEach(countUp);
      el.querySelectorAll(".bars").forEach(function (b) { setTimeout(function () { b.classList.add("is-drawn"); }, 250); });
      revealObserver.unobserve(el);
    };
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) show(entry.target); });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { revealObserver.observe(el); });
    // Backup for fast scrolling: anything already above the bottom of the screen is shown.
    var pending = false;
    window.addEventListener("scroll", function () {
      if (pending) return;
      pending = true;
      setTimeout(function () {
        pending = false;
        var limit = window.innerHeight;
        reveals.forEach(function (el) { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < limit) show(el); });
      }, 150);
    }, { passive: true });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
    document.querySelectorAll(".bars").forEach(function (b) { b.classList.add("is-drawn"); });
  }

  /* ---------- Typing effect in the hero ---------- */
  var typer = document.getElementById("typer");
  if (typer && !reduceMotion) {
    var words = typer.dataset.words.split("|");
    var w = 0, i = words[0].length, deleting = true;
    var holdUntil = performance.now() + 2200;
    function type(now) {
      if (now >= holdUntil) {
        if (deleting) {
          i--;
          if (i <= 0) { i = 0; deleting = false; w = (w + 1) % words.length; holdUntil = now + 300; }
          else holdUntil = now + 28;
        } else {
          i++;
          if (i >= words[w].length) { i = words[w].length; deleting = true; holdUntil = now + 2200; }
          else holdUntil = now + 55;
        }
        typer.textContent = words[w].slice(0, i);
      }
      requestAnimationFrame(type);
    }
    requestAnimationFrame(type);
  }

  /* ---------- Cursor spotlight on cards ---------- */
  if (finePointer) {
    document.querySelectorAll(".spotlight").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- Copy email ---------- */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  }
  var copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.dataset.email;
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = email; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        showToast(ok ? "Email address copied" : email);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () { showToast("Email address copied"); }, fallback);
      } else {
        fallback();
      }
    });
  }

  /* ---------- Particle network in the background ---------- */
  var canvas = document.getElementById("particles");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, points = [], mouse = { x: -9999, y: -9999 }, running = true, rafId = 0;
  var COLORS = ["45,212,191", "168,85,247", "236,72,153"];

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(70, Math.max(26, (W * H) / 22000)));
    while (points.length < target) points.push(makePoint());
    points.length = target;
  }
  function makePoint() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.6, c: COLORS[(Math.random() * COLORS.length) | 0]
    };
  }
  // Draw one picture of the network; move the points first when animating.
  function draw(move) {
    ctx.clearRect(0, 0, W, H);
    var linkDist = W < 640 ? 110 : 150;
    for (var a = 0; a < points.length; a++) {
      var p = points[a];
      if (move) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
        var mdx = mouse.x - p.x, mdy = mouse.y - p.y;
        if (mdx * mdx + mdy * mdy < 32400) { p.x += mdx * 0.0025; p.y += mdy * 0.0025; }
      }
      for (var b = a + 1; b < points.length; b++) {
        var q = points[b], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < linkDist) {
          ctx.strokeStyle = "rgba(" + p.c + "," + (0.16 * (1 - d / linkDist)).toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(" + p.c + ",0.75)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  function frame() {
    if (!running) return;
    draw(true);
    rafId = requestAnimationFrame(frame);
  }

  resize();
  if (reduceMotion) {
    // "Reduce motion" is on: show a still network, no movement.
    draw(false);
    window.addEventListener("resize", function () { resize(); draw(false); });
    return;
  }
  window.addEventListener("resize", resize);
  if (finePointer) {
    window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
  }
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    cancelAnimationFrame(rafId);
    if (running) rafId = requestAnimationFrame(frame);
  });
  rafId = requestAnimationFrame(frame);
})();
