var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Theme follows the visitor's browser/OS, live */
(function () {
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    document.documentElement.setAttribute("data-theme", mq.matches ? "dark" : "light");
  }
  apply();
  if (mq.addEventListener) mq.addEventListener("change", apply);
  else if (mq.addListener) mq.addListener(apply);
})();

/* Split hero title into chars with stagger */
document.querySelectorAll("[data-split]").forEach(function (el) {
  var text = el.textContent;
  el.textContent = "";
  text.split("").forEach(function (c, idx) {
    var s = document.createElement("span");
    s.className = "ch";
    s.textContent = c;
    s.style.transitionDelay = (0.25 + idx * 0.055) + "s";
    el.appendChild(s);
  });
});

/* Preloader counter -> curtain lift -> hero intro (one timeline) */
(function () {
  var pre = document.getElementById("preloader");
  var count = document.getElementById("pre-count");
  var fill = document.getElementById("pre-bar-fill");
  if (!pre || reducedMotion) {
    if (pre) pre.remove();
    document.body.classList.add("loaded");
    return;
  }
  var start = null, DUR = 1150;
  function step(t) {
    if (!start) start = t;
    var p = Math.min((t - start) / DUR, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    var n = Math.round(eased * 100);
    count.textContent = n;
    fill.style.width = n + "%";
    if (p < 1) requestAnimationFrame(step);
    else {
      pre.classList.add("done");
      document.body.classList.add("loaded");
      setTimeout(function () { pre.remove(); }, 1000);
    }
  }
  requestAnimationFrame(step);
})();

/* Background slideshow (automatic only) */
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll(".bg-slide"));
  var progress = document.getElementById("slide-progress");
  var tag = document.getElementById("caption-tag");
  var name = document.getElementById("caption-name");
  var flash = document.getElementById("bg-flash");
  var captions = [
    ["STARLIGHT", "Anya Forger"],
    ["SECRET AGENT", "Anya Forger"],
    ["ESPER AWAKENING", "Anya Forger"]
  ];
  if (!imgs.length) return;
  var i = 0, first = true;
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
    tag.textContent = captions[i][0];
    name.textContent = captions[i][1];
    if (progress) {
      progress.style.transition = "none"; progress.style.width = "0";
      requestAnimationFrame(function () {
        progress.style.transition = "width 5.2s linear"; progress.style.width = "100%";
      });
    }
  }
  show(0);
  if (!reducedMotion) setInterval(function () { show(i + 1); }, 5200);
})();

/* Typewriter bio */
(function () {
  var el = document.getElementById("typewriter");
  if (!el) return;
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
    if (!deleting) {
      ci++;
      el.textContent = line.slice(0, ci);
      if (ci === line.length) { deleting = true; return setTimeout(tick, 2100); }
      return setTimeout(tick, 55);
    }
    ci--;
    el.textContent = line.slice(0, ci);
    if (ci === 0) { deleting = false; li = (li + 1) % lines.length; return setTimeout(tick, 380); }
    setTimeout(tick, 26);
  }
  tick();
})();

/* Scroll reveal + scramble headings + count-up */
(function () {
  var targets = document.querySelectorAll(".section-head, .social, .esper, .donate, .footer-giant");
  targets.forEach(function (el, idx) {
    el.classList.add("io");
    el.style.transitionDelay = ((idx % 4) * 0.08) + "s";
  });
  var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦#%&";
  function scramble(el) {
    var final = el.getAttribute("data-text");
    if (!final || reducedMotion) return;
    var frame = 0, total = 26;
    var iv = setInterval(function () {
      frame++;
      var reveal = Math.floor(final.length * frame / total);
      var out = final.slice(0, reveal);
      for (var k = reveal; k < final.length; k++) {
        out += final[k] === " " ? " " : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      el.textContent = out;
      if (frame >= total) { el.textContent = final; clearInterval(iv); }
    }, 34);
  }
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reducedMotion) { el.textContent = target; return; }
    var start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      entry.target.querySelectorAll(".scramble").forEach(scramble);
      entry.target.querySelectorAll(".count").forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  targets.forEach(function (el) { io.observe(el); });
  setTimeout(function () {
    targets.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 1.15) el.classList.add("in");
    });
  }, 1600);
})();

/* Velocity marquee */
(function () {
  var track = document.getElementById("marquee-track");
  if (!track) return;
  var x = 0, lastY = scrollY, vel = 0;
  (function loop() {
    var dy = scrollY - lastY;
    lastY = scrollY;
    vel += (dy - vel) * 0.08;
    x -= 0.65 + Math.min(Math.abs(vel) * 0.55, 9);
    var half = track.scrollWidth / 2;
    if (half > 0 && -x >= half) x += half;
    var skew = Math.max(-9, Math.min(9, vel * -0.55));
    track.style.transform = "translateX(" + x + "px) skewX(" + skew + "deg)";
    requestAnimationFrame(loop);
  })();
})();

/* Custom cursor with lag */
(function () {
  if (!finePointer || reducedMotion) return;
  var ring = document.getElementById("cursor-ring");
  var dot = document.getElementById("cursor-dot");
  var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  window.addEventListener("pointermove", function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = "translate(" + mx + "px," + my + "px)";
  }, { passive: true });
  (function loop() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = "translate(" + rx + "px," + ry + "px)";
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll("a, button, .skill").forEach(function (el) {
    el.addEventListener("pointerenter", function () { ring.classList.add("grow"); });
    el.addEventListener("pointerleave", function () { ring.classList.remove("grow"); });
  });
})();

/* Magnetic elements */
(function () {
  if (!finePointer || reducedMotion) return;
  document.querySelectorAll(".magnetic").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = "translate(" + dx * 0.32 + "px," + dy * 0.32 + "px)";
    });
    el.addEventListener("pointerleave", function () {
      el.style.transition = "transform .55s cubic-bezier(.22,1,.36,1)";
      el.style.transform = "";
      setTimeout(function () { el.style.transition = ""; }, 560);
    });
  });
})();

/* 3D tilt + specular tracking */
(function () {
  document.querySelectorAll(".glass").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });
  if (!finePointer || reducedMotion) return;
  document.querySelectorAll(".tilt").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(900px) rotateX(" + (-py * 7) + "deg) rotateY(" + (px * 9) + "deg) translateY(-3px)";
    });
    el.addEventListener("pointerleave", function () {
      el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
      el.style.transform = "";
      setTimeout(function () { el.style.transition = ""; }, 610);
    });
  });
})();

/* Background parallax + scroll progress */
(function () {
  var stage = document.getElementById("bg-stage");
  var bar = document.getElementById("scroll-progress");
  var tx = 0, ty = 0, cx = 0, cy = 0;
  if (finePointer) {
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / innerWidth - 0.5) * -24;
      ty = (e.clientY / innerHeight - 0.5) * -17;
    }, { passive: true });
  }
  (function loop() {
    cx += (tx - cx) * 0.045; cy += (ty - cy) * 0.045;
    if (stage && !reducedMotion) {
      var sy = Math.min(scrollY * 0.06, 60);
      stage.style.transform = "translate3d(" + cx + "px," + (cy + sy) + "px,0)";
    }
    if (bar) {
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    }
    requestAnimationFrame(loop);
  })();
})();

/* Ambient sparkles */
(function () {
  var canvas = document.getElementById("sparkles");
  if (!canvas || reducedMotion) return;
  var ctx = canvas.getContext("2d");
  var parts = [];
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize();
  window.addEventListener("resize", resize);
  for (var k = 0; k < 46; k++) {
    parts.push({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.1 + 0.6, s: Math.random() * 0.45 + 0.14,
      drift: Math.random() * 0.5 - 0.25, tw: Math.random() * Math.PI * 2
    });
  }
  (function loop(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach(function (p) {
      p.y -= p.s; p.x += p.drift + Math.sin(t / 1600 + p.tw) * 0.18;
      if (p.y < -6) { p.y = canvas.height + 6; p.x = Math.random() * canvas.width; }
      var a = 0.32 + Math.sin(t / 700 + p.tw) * 0.26;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,214,228," + Math.max(a, 0.05) + ")";
      ctx.fill();
    });
    requestAnimationFrame(loop);
  })(0);
})();

/* Copy bank account + confetti */
(function () {
  var btn = document.getElementById("copy-bank-btn");
  var toast = document.getElementById("copy-toast");
  var account = document.getElementById("bank-account").textContent.trim();
  var canvas = document.getElementById("confetti");
  function burst() {
    if (reducedMotion || !canvas) return;
    canvas.width = innerWidth; canvas.height = innerHeight;
    var ctx = canvas.getContext("2d");
    var colors = ["#e75480", "#9b5de5", "#f6bd60", "#ffc2d6", "#ffffff"];
    var parts = [];
    var rect = btn.getBoundingClientRect();
    var ox = rect.left + rect.width / 2, oy = rect.top + rect.height / 2;
    for (var k = 0; k < 90; k++) {
      var ang = Math.random() * Math.PI * 2, sp = Math.random() * 7 + 2.5;
      parts.push({ x: ox, y: oy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 3.4,
        r: Math.random() * 4.4 + 2, c: colors[k % colors.length], rot: Math.random() * Math.PI });
    }
    var start = null;
    function frame(t) {
      if (!start) start = t;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.24; p.vx *= 0.985; p.rot += 0.12;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.62);
        ctx.restore();
      });
      if (t - start < 1500) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }
  btn.addEventListener("click", function () {
    function done() {
      toast.classList.add("show");
      burst();
      setTimeout(function () { toast.classList.remove("show"); }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(account).then(done, done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = account; document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove(); done();
    }
  });
})();

/* Local time */
(function () {
  var el = document.getElementById("local-time");
  if (!el) return;
  function tick() {
    el.textContent = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
  tick();
  setInterval(tick, 1000);
})();

/* Esper mind reading + aura farming */
(function () {
  var orb = document.getElementById("mind-orb");
  var reading = document.getElementById("mind-reading");
  if (!orb || !reading) return;
  var thoughts = [
    "“Bạn đang nghĩ... web này ngầu quá.”",
    "“Trong đầu bạn toàn là đậu phộng.”",
    "“Bạn sắp bấm nút sao chép STK.”",
    "“Anya nghe thấy: waku waku!”",
    "“Bạn đang farm aura trong im lặng.”",
    "“Suy nghĩ của bạn: thêm hiệu ứng nữa đi.”",
    "“Bạn vừa nghĩ đến việc cuộn xuống tiếp.”",
    "“Đầu bạn đang phát nhạc nền anime.”",
    "“Bạn đang giấu một bí mật... là bạn thích web này.”",
    "“Sóng não cho thấy: đói rồi, ăn đậu phộng thôi.”"
  ];
  var last = -1, busy = false;
  var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦#%&";
  orb.addEventListener("click", function () {
    if (busy) return;
    busy = true;
    orb.classList.add("reading");
    reading.textContent = "... đang đọc ...";
    var idx;
    do { idx = Math.floor(Math.random() * thoughts.length); } while (idx === last);
    last = idx;
    var final = thoughts[idx];
    setTimeout(function () {
      orb.classList.remove("reading");
      if (reducedMotion) { reading.textContent = final; busy = false; return; }
      var frame = 0, total = 30;
      var iv = setInterval(function () {
        frame++;
        var reveal = Math.floor(final.length * frame / total);
        var out = final.slice(0, reveal);
        for (var k = reveal; k < final.length; k++) {
          out += final[k] === " " ? " " : glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        reading.textContent = out;
        if (frame >= total) { reading.textContent = final; clearInterval(iv); busy = false; }
      }, 30);
    }, 950);
  });

  var btn = document.getElementById("aura-btn");
  var fill = document.getElementById("aura-fill");
  var rank = document.getElementById("aura-rank");
  var aura = 0, charging = false, raf = null;
  var ranks = [
    [0, "Chưa farm"], [18, "Có mùi aura"], [38, "Aura farming"],
    [58, "Aura thần sầu"], [78, "Chiến Thần Aura"], [97, "AURA VÔ CỰC ✦"]
  ];
  function render() {
    fill.style.width = aura + "%";
    var label = ranks[0][1];
    ranks.forEach(function (r) { if (aura >= r[0]) label = r[1]; });
    rank.textContent = label + " · " + Math.round(aura) + "%";
  }
  function loop() {
    aura = Math.min(100, aura + (charging ? 0.85 : -0.22));
    if (aura < 0) aura = 0;
    render();
    if (charging || aura > 0) raf = requestAnimationFrame(loop);
    else raf = null;
  }
  function start(e) {
    e.preventDefault();
    charging = true;
    btn.classList.add("charging");
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function stop() {
    charging = false;
    btn.classList.remove("charging");
  }
  btn.addEventListener("pointerdown", start);
  window.addEventListener("pointerup", stop);
  btn.addEventListener("pointerleave", stop);
  render();
})();
