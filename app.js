(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(els, function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  Array.prototype.forEach.call(els, function (el) { io.observe(el); });
})();

// Share button: native share sheet where available, otherwise copy the landing-page link.
(function () {
  // Always share the landing page, whichever page the button is on.
  var SITE = "https://arghyasarkar.github.io/";
  var TITLE = "Arghya Sarkar \u2014 Data & AI Builder / Operator";
  function flash(btn, text) {
    var label = btn.querySelector(".share-label");
    var old = label.textContent;
    label.textContent = text;
    setTimeout(function () { label.textContent = old; }, 1800);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".share"), function (btn) {
    btn.addEventListener("click", function () {
      var url = SITE;
      if (navigator.share) {
        navigator.share({ title: TITLE, url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { flash(btn, "Link copied"); },
          function () { window.prompt("Copy this link:", url); });
      } else {
        window.prompt("Copy this link:", url);
      }
    });
  });
})();
