(function () {
  "use strict";

  // ---- Mobile menu: close when a link is chosen or when clicking outside ----
  document.querySelectorAll("details.mobile-nav").forEach(function (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu.removeAttribute("open");
    });
    document.addEventListener("click", function (e) {
      if (menu.hasAttribute("open") && !menu.contains(e.target)) menu.removeAttribute("open");
    });
  });

  // ---- Filterable grids (books, pillar guides, all guides) ----
  document.querySelectorAll("[data-filter-grid]").forEach(function (grid) {
    var scope = grid.closest("section") || grid.parentElement;
    var bars = Array.prototype.slice.call(scope.querySelectorAll(".filter-bar"));
    var items = Array.prototype.slice.call(grid.querySelectorAll(".filter-item"));
    var search = scope.querySelector("#guide-search");
    var countEl = scope.querySelector("#guide-count") || document.getElementById("guide-count");
    var emptyEl = scope.querySelector("#guide-empty") || document.getElementById("guide-empty");
    var total = items.length;
    var state = bars.map(function () { return "all"; });

    function apply() {
      var q = (search && search.value ? search.value : "").trim().toLowerCase();
      var terms = q ? q.split(/\s+/) : [];
      var visible = 0;
      items.forEach(function (item) {
        var ok = true;
        bars.forEach(function (bar, i) {
          var val = state[i];
          if (val && val !== "all") {
            var cat = item.getAttribute("data-cat") || "";
            var pillar = item.getAttribute("data-pillar") || "";
            if (cat !== val && pillar !== val) ok = false;
          }
        });
        if (ok && terms.length) {
          var hay = item.getAttribute("data-search") || "";
          for (var t = 0; t < terms.length; t++) {
            if (hay.indexOf(terms[t]) === -1) { ok = false; break; }
          }
        }
        item.hidden = !ok;
        if (ok) visible++;
      });
      if (countEl) {
        countEl.textContent = visible === total
          ? "Showing all " + total + " guides"
          : "Showing " + visible + " of " + total + " guides";
      }
      if (emptyEl) emptyEl.hidden = visible !== 0;
    }

    bars.forEach(function (bar, i) {
      bar.addEventListener("click", function (e) {
        var chip = e.target.closest("button[data-filter]");
        if (!chip || !bar.contains(chip)) return;
        bar.querySelectorAll("button[data-filter]").forEach(function (b) { b.classList.remove("is-active"); });
        chip.classList.add("is-active");
        state[i] = chip.getAttribute("data-filter");
        apply();
      });
    });

    if (search) {
      var timer = null;
      search.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(apply, 90);
      });
    }
  });
})();
