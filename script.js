/* Imran Mahmood Aunik — Academic Portfolio
   Plain JavaScript: photo lightbox, mobile menu, scroll reveal, footer year. */

(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Photo lightbox ---------- */
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightboxImg");
  var boxCaption = document.getElementById("lightboxCaption");
  var boxClose = document.getElementById("lightboxClose");
  var lastFocused = null;

  function openLightbox(src, caption) {
    if (!box) return;
    lastFocused = document.activeElement;
    boxImg.src = src;
    boxImg.alt = caption || "";
    boxCaption.textContent = caption || "";
    box.hidden = false;
    document.body.style.overflow = "hidden";
    if (boxClose) boxClose.focus();
  }

  function closeLightbox() {
    if (!box || box.hidden) return;
    box.hidden = true;
    boxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll(".photo"), function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(btn.getAttribute("data-full"), btn.getAttribute("data-caption"));
    });
  });

  if (box) {
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target === boxImg) closeLightbox();
    });
  }
  if (boxClose) boxClose.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Reveal sections on scroll ---------- */
  var targets = document.querySelectorAll(".project, .card-accent, .tool, .quote, .ref, .box");

  if ("IntersectionObserver" in window && targets.length) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add("reveal"); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    Array.prototype.forEach.call(targets, function (el) { observer.observe(el); });
  }
})();
