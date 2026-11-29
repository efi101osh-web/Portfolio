// Small extras. The page works fully without this file.
(function () {
  var root = document.documentElement;

  // ---- Light / dark switch ----
  var themeSwitch = document.getElementById("theme-switch");
  function labelSwitch() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeSwitch.setAttribute("aria-label", dark ? "Use light theme" : "Use dark theme");
  }
  if (themeSwitch) {
    labelSwitch();
    themeSwitch.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* private mode: ignore */ }
      labelSwitch();
    });
  }

  // ---- Line under the top bar once the page scrolls ----
  var topbar = document.querySelector(".topbar");
  function onScroll() { topbar.classList.toggle("is-scrolled", window.scrollY > 4); }
  if (topbar) {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---- Mark the menu link for the section on screen ----
  var links = Array.prototype.slice.call(document.querySelectorAll(".topnav a"));
  if ("IntersectionObserver" in window && links.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    links.forEach(function (a) {
      var section = document.querySelector(a.getAttribute("href"));
      if (section) observer.observe(section);
    });
    // The intro has no menu link, so reaching it clears the highlight
    var intro = document.getElementById("intro");
    if (intro) observer.observe(intro);
  }

  // ---- Keep the footer year current ----
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
