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

// Replay the color block slide-in when a new color is picked.
document.addEventListener("click", function (event) {
  if (!event.target.closest(".color")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var block = document.querySelector(".home .color-block");
  if (!block || !block.animate) return;

  block.animate([{ translate: "-40vw 0" }, { translate: "0 0" }], {
    duration: 1200,
    easing: "cubic-bezier(.22, 1, .36, 1)"
  });
});
