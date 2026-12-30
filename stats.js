/* MEEN sale page — free no-account counters (abacus.jasoncameron.dev)
   Counters (namespace: meen-sale):
     views   – every visit (ar + en)
     english – English page visits only
     dwell30 – visits that stayed 30s or more
     scroll  – visits that reached the bottom of the page            */
(function () {
  var BASE = "https://abacus.jasoncameron.dev";
  var NS = "meen-sale";
  var isEN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var t0 = Date.now();
  var hit30 = false, hitScroll = false, reached = false;

  function hit(key, cb) {
    fetch(BASE + "/hit/" + NS + "/" + key, { mode: "cors", cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (cb && d && typeof d.value === "number") cb(d.value); })
      .catch(function () {});
  }

  // 1) page view (+ english counter)
  hit("views", function (v) {
    var el = document.getElementById("visitors");
    if (el) el.textContent = v.toLocaleString("en-US");
  });
  if (isEN) hit("english");

  // 2) 30 seconds on page
  setTimeout(function () {
    if (document.visibilityState === "visible" && !hit30) { hit30 = true; hit("dwell30"); }
  }, 30000);

  // 3) reached the bottom
  function checkBottom() {
    if (hitScroll) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0 && window.scrollY / h >= 0.95) { hitScroll = true; hit("scroll"); }
  }
  window.addEventListener("scroll", checkBottom, { passive: true });
  checkBottom();
})();
