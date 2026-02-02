(function () {
  "use strict";

  document.querySelectorAll("[data-redirect]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var card = btn.closest("[data-link]");
      if (card && card.dataset.link) {
        e.preventDefault();
        window.location.href = card.dataset.link;
      }
    });
  });
})();
