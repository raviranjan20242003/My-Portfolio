/* ==========================================================
   Ravi Ranjan - Portfolio scripts
   Linked at the bottom of index.html (script tag, src="script.js")
   Handles: theme toggle, mobile menu, cursor, scroll reveal,
            email button, footer year
   ========================================================== */

(function () {
  "use strict";
  var EMAIL = "raviranjanjj66@gmail.com";
  var isMobile = window.matchMedia("(pointer: coarse)").matches;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Safe storage (can throw in private mode / sandboxed frames)
  function store(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }
  function load(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }

  // Footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // Custom cursor (desktop only, skipped for reduced motion)
  var cur = document.getElementById("cursor");
  var ring = document.getElementById("cursor-ring");
  if (isMobile || reduceMotion) {
    document.body.classList.remove("cursor-visible");
  } else {
    var mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      cur.style.left = mx - 5 + "px";
      cur.style.top = my - 5 + "px";
    });
    (function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx - 19 + "px";
      ring.style.top = ry - 19 + "px";
      requestAnimationFrame(animateRing);
    })();
    document
      .querySelectorAll("a,button,.project-card,.contact-card,.skill-group")
      .forEach(function (el) {
        el.addEventListener("mouseenter", function () {
          ring.style.transform = "scale(1.6)";
          cur.style.transform = "scale(0.5)";
        });
        el.addEventListener("mouseleave", function () {
          ring.style.transform = "scale(1)";
          cur.style.transform = "scale(1)";
        });
      });
  }

  // Scroll progress bar
  var pb = document.getElementById("progress-bar");
  window.addEventListener(
    "scroll",
    function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      pb.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    },
    { passive: true },
  );

  // Theme
  window.toggleTheme = function () {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    store("theme", t);
  };
  var saved = load("theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  // Mobile menu
  var mobileMenu = document.getElementById("mobile-menu");
  window.toggleMobileMenu = function () {
    mobileMenu.classList.toggle("open");
  };
  window.closeMobileMenu = function () {
    mobileMenu.classList.remove("open");
  };

  // Toast + clipboard
  var toast = document.getElementById("toast"),
    tt;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (res, rej) {
      var ta = document.createElement("textarea");
      ta.value = t;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? res() : rej();
      } catch (e) {
        rej();
      }
      document.body.removeChild(ta);
    });
  }

  // Email: phones use mailto:, desktops open Gmail and copy the address as a fallback
  document.querySelectorAll(".js-email").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (isMobile) return;
      e.preventDefault();
      copyText(EMAIL).then(
        function () {
          showToast("Email copied: " + EMAIL);
        },
        function () {
          showToast("Email me at " + EMAIL);
        },
      );
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
          EMAIL +
          "&su=" +
          encodeURIComponent("Hello Ravi"),
        "_blank",
      );
    });
  });

  // Scroll reveal
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }
})();
