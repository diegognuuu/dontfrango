// Time since the refund request: Aug 29, 2026, midnight in Brasília (UTC-3).
(function () {
  var start = new Date("2026-08-29T00:00:00-03:00").getTime();
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var s = Math.max(0, Math.floor((Date.now() - start) / 1000));
    var d = Math.floor(s / 86400);
    var h = Math.floor((s % 86400) / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    document.querySelectorAll("[data-days]").forEach(function (el) { el.textContent = d; });
    document.querySelectorAll("[data-h]").forEach(function (el) { el.textContent = pad(h); });
    document.querySelectorAll("[data-m]").forEach(function (el) { el.textContent = pad(m); });
    document.querySelectorAll("[data-s]").forEach(function (el) { el.textContent = pad(sec); });
  }
  tick();
  setInterval(tick, 1000);
})();
