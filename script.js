// Theme: remember choice, default to system preference
(function () {
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  var btn = document.getElementById("theme-toggle");
  function renderIcon() {
    btn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀" : "☾";
  }
  renderIcon();
  btn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    renderIcon();
  });
})();

// Visual slideshow
(function () {
  var imgs = document.querySelectorAll(".visual-img");
  var dots = document.querySelectorAll(".visual-dots .dot");
  if (imgs.length < 2) return;
  var i = 0;
  setInterval(function () {
    imgs[i].classList.remove("active");
    dots[i].classList.remove("active");
    i = (i + 1) % imgs.length;
    imgs[i].classList.add("active");
    dots[i].classList.add("active");
  }, 5000);
})();

// Copy bank account
(function () {
  var btn = document.getElementById("copy-bank-btn");
  var toast = document.getElementById("copy-toast");
  btn.addEventListener("click", function () {
    var account = document.getElementById("bank-account").textContent.trim();
    function done() {
      toast.classList.add("show");
      setTimeout(function () { toast.classList.remove("show"); }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(account).then(done).catch(done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = account;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  });
})();
