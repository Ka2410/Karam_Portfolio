(function () {
  "use strict";

  // The portfolio no longer uses the template's legacy slideshow or video gallery.
  // Keep only the page preloader behavior used by the current layout.
  window.addEventListener("load", function () {
    var preloader = document.getElementById("preloader");
    if (!preloader) return;

    window.setTimeout(function () {
      preloader.classList.add("preloaded");
    }, 800);
  });
})();
