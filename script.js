var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Theme: follow the visitor's browser/OS setting automatically, live
(function () {
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    document.documentElement.setAttribute("data-theme", mq.matches ? "dark" : "light");
  }
  apply();
  if (mq.addEventListener) mq.addEventListener("change", apply);
  else if (mq.addListener) mq.addListener(apply);
})();

// Background slideshow (automatic only)
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll(".bg-slide"));
  var progress = document.getElementById("slide-progress");

  var tag = document.getElementById("caption-tag");
  var name = document.getElementById("caption-name");
  var captions = [
    ["STARLIGHT", "Anya Forger"],
    ["SECRET AGENT", "Anya Forger"],
    ["ESPER AWAKENING", "Anya Forger"]
  ];
  if (!imgs.length) return;
  var i = 0, timer = null;
  var flash = document.getElementById("bg-flash");
  var first = true;
  function show(n) {
    var prev = imgs[i];
    prev.classList.remove("active");
    if (!first) {
      prev.classList.add("leaving");
      setTimeout(function () { prev.classList.remove("leaving"); }, 1950);
      if (flash) { flash.classList.remove("burst"); void flash.offsetWidth; flash.classList.add("burst"); }
      [tag, name].forEach(function (el) {
        el.classList.remove("caption-flip"); void el.offsetWidth; el.classList.add("caption-flip");
      });
    }
    first = false;
    i = (n + imgs.length) % imgs.length;
    imgs[i].classList.add("active");
    tag.textContent = captions[i][0]; name.textContent = captions[i][1];
    if (progress) {
      progress.style.transition = "none"; progress.style.width = "0";
      requestAnimationFrame(function () {
        progress.style.transition = "width 5.2s linear"; progress.style.width = "100%";
      });
    }
  }
  function play() { if (!reducedMotion) timer = setInterval(function () { show(i + 1); }, 5200); }
  show(0); play();
})();

// Typewriter bio
(function () {
  var el = document.getElementById("typewriter");
  var lines = [
    "Đọc thấu suy nghĩ đối thủ.",
    "Aura farming thần sầu.",
    "Chiến Thần LQM · 11 ấn.",
    "..."
  ];
  if (reducedMotion) { el.textContent = lines[0]; return; }
  var li = 0, ci = 0, deleting = false;
  function tick() {
    var line = lines[li];
    el.textContent = line.slice(0, ci);
    var delay = deleting ? 34 : 68;
    if (!deleting && ci === line.length) { delay = 1900; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; li = (li + 1) % lines.length; delay = 380; }
    else ci += deleting ? -1 : 1;
    setTimeout(tick, delay);
  }
  tick();
})();

// Scroll reveal + count-up
(function () {
  var revealEls = document.querySelectorAll(".reveal");
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reducedMotion) { el.textContent = target; return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, idx) {
      if (!entry.isIntersecting) return;
      setTimeout(function () { entry.target.classList.add("visible"); }, idx * 70);
      entry.target.querySelectorAll(".count").forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });
  // Safety net: never leave content hidden if the observer misses
  setTimeout(function () {
    revealEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 1.2) el.classList.add("visible");
    });
  }, 900);
})();

// 3D tilt + spotlight tracking
(function () {
  if (reducedMotion || window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".tilt").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (x * 100) + "%");
      card.style.setProperty("--my", (y * 100) + "%");
      card.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 5) + "deg) rotateY(" + ((x - 0.5) * 5) + "deg) translateY(-2px)";
    });
    card.addEventListener("pointerleave", function () { card.style.transform = ""; });
  });
})();

// Magnetic buttons
(function () {
  if (reducedMotion || window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".magnetic").forEach(function (btn) {
    btn.addEventListener("pointermove", function (e) {
      var r = btn.getBoundingClientRect();
      btn.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22) + "px," + ((e.clientY - r.top - r.height / 2) * 0.28) + "px)";
    });
    btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
  });
})();

// Cursor glow follows mouse
(function () {
  if (reducedMotion || window.matchMedia("(hover: none)").matches) return;
  var glow = document.getElementById("cursor-glow");
  var tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty;
  addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; });
  (function loop() {
    x += (tx - x) * 0.08; y += (ty - y) * 0.08;
    glow.style.left = x + "px"; glow.style.top = y + "px";
    requestAnimationFrame(loop);
  })();
})();

// Scroll progress bar
(function () {
  var bar = document.getElementById("scroll-progress");
  addEventListener("scroll", function () {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, { passive: true });
})();

// Ambient sparkles
(function () {
  if (reducedMotion) return;
  var canvas = document.getElementById("sparkles");
  var ctx = canvas.getContext("2d");
  var particles = [];
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize(); addEventListener("resize", resize);
  for (var i = 0; i < 55; i++) {
    particles.push({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 1.9 + 0.5, s: Math.random() * 0.35 + 0.08,
      drift: (Math.random() - 0.5) * 0.22, phase: Math.random() * Math.PI * 2
    });
  }
  (function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.y -= p.s; p.x += p.drift + Math.sin(t / 1600 + p.phase) * 0.14;
      if (p.y < -6) { p.y = innerHeight + 6; p.x = Math.random() * innerWidth; }
      var twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t / 900 + p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(231,84,128," + (0.5 * twinkle) + ")";
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })(0);
})();

// Copy bank account + confetti burst
(function () {
  var btn = document.getElementById("copy-bank-btn");
  var toast = document.getElementById("copy-toast");
  var canvas = document.getElementById("confetti");
  var ctx = canvas.getContext("2d");
  function confetti() {
    if (reducedMotion) return;
    canvas.width = innerWidth; canvas.height = innerHeight;
    var colors = ["#e75480", "#9b5de5", "#f6bd60", "#34c759", "#4cc9f0"];
    var pieces = [];
    for (var i = 0; i < 110; i++) {
      pieces.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * 220,
        y: innerHeight * 0.72,
        vx: (Math.random() - 0.5) * 11, vy: -(Math.random() * 9 + 6),
        w: Math.random() * 8 + 5, h: Math.random() * 5 + 3,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colors[i % colors.length]
      });
    }
    var start = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var alive = false;
      pieces.forEach(function (p) {
        p.vy += 0.32; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y < innerHeight + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive && now - start < 3200) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })(start);
  }
  btn.addEventListener("click", function () {
    var account = document.getElementById("bank-account").textContent.trim();
    function done() {
      toast.classList.add("show");
      confetti();
      setTimeout(function () { toast.classList.remove("show"); }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(account).then(done).catch(done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = account; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); done();
    }
  });
})();

// Liquid glass specular highlight follows the pointer
(function () {
  if (reducedMotion || window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".glass").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });
})();

// Background parallax: stage drifts with pointer and scroll
(function () {
  var stage = document.getElementById("bg-stage");
  if (!stage || reducedMotion) return;
  var tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener("pointermove", function (e) {
    tx = (e.clientX / innerWidth - .5) * -22;
    ty = (e.clientY / innerHeight - .5) * -16;
  }, { passive: true });
  (function loop() {
    cx += (tx - cx) * .045; cy += (ty - cy) * .045;
    var sy = Math.min(scrollY * .06, 60);
    stage.style.transform = "translate3d(" + cx + "px," + (cy + sy) + "px,0)";
    requestAnimationFrame(loop);
  })();
})();
