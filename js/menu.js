(function () {
  "use strict";

  var pages = Array.prototype.slice.call(document.querySelectorAll(".pages > .page"));
  var desktopNav = document.getElementById("desktop-nav");
  var mobileNav = document.getElementById("mobile-nav");
  var aboutButton = document.getElementById("link-about");

  if (!pages.length || !desktopNav || !mobileNav) return;

  function pageFromHash() {
    var id = window.location.hash.replace(/^#/, "");
    return pages.findIndex(function (page) { return page.id === id; });
  }

  function pageIndexFromLocation() {
    var index = pageFromHash();
    return index >= 0 ? index : 0;
  }

  var currentPage = pageIndexFromLocation();
  var initialPage = currentPage;


  var revealer = typeof window.Revealer === "function"
    ? new window.Revealer({
      nmbLayers: 3,
      bgcolor: ["#eee", "#ffb400", "#eee"],
      effect: "anim--effect-3",
      onStart: function (direction) {
        pages[currentPage].classList.add("page--animate-" + direction);
      },
      onEnd: function (direction) {
        pages[currentPage].classList.remove("page--animate-" + direction);
      }
    })
    : null;

  var directions = [
    "top",
    "bottom",
    "right",
    "left",
    "cornertopleft",
    "cornertopright",
    "cornerbottomleft",
    "cornerbottomright"
  ];

  function getDirection() {
    for (var i = 0; i < directions.length; i += 1) {
      if (document.body.classList.contains("animation-" + directions[i])) {
        return directions[i];
      }
    }
    return "top";
  }

  function updateNavigation(index) {
    [
      { nav: desktopNav, selector: ".desktop-nav-element" },
      { nav: mobileNav, selector: ".mobile-nav-element" }
    ].forEach(function (entry) {
      var items = entry.nav.querySelectorAll(entry.selector);
      Array.prototype.forEach.call(items, function (item, itemIndex) {
        var active = itemIndex === index;
        item.classList.toggle("active", active);
        if (active) {
          item.setAttribute("aria-current", "page");
        } else {
          item.removeAttribute("aria-current");
        }
      });
    });
  }

  function navigateTo(index, updateUrl) {
    if (!Number.isInteger(index) || index < 0 || index >= pages.length) return;
    if (index === currentPage) {
      updateNavigation(index);
      if (updateUrl !== false && window.location.hash !== "#" + pages[index].id) {
        window.history.pushState({ page: pages[index].id }, "", "#" + pages[index].id);
      }
      return;
    }
    if (revealer && revealer.isAnimating) return;

    var previousPage = currentPage;
    var nextPage = pages[index];
    var direction = getDirection();

    updateNavigation(index);
    document.body.classList.toggle("home-page", index === 0);

    function completeNavigation() {
      pages[previousPage].classList.remove("page--current");
      pages[previousPage].removeAttribute("aria-current");
      pages[previousPage].setAttribute("aria-hidden", "true");
      currentPage = index;
      nextPage.classList.add("page--current");
      nextPage.setAttribute("aria-current", "page");
      nextPage.removeAttribute("aria-hidden");
      nextPage.scrollTop = 0;
    }

    if (updateUrl !== false && window.location.hash !== "#" + nextPage.id) {
      window.history.pushState({ page: nextPage.id }, "", "#" + nextPage.id);
    }

    if (revealer && updateUrl !== false) {
      revealer.reveal(direction, 750, completeNavigation);
    } else {
      completeNavigation();
    }
  }

  function bindNavigation(nav, selector) {
    nav.addEventListener("click", function (event) {
      var item = event.target.closest(selector);
      if (!item || !nav.contains(item)) return;

      var items = Array.prototype.slice.call(nav.querySelectorAll(selector));
      navigateTo(items.indexOf(item));
    });

    nav.addEventListener("keydown", function (event) {
      var item = event.target.closest(selector);
      if (!item || !nav.contains(item)) return;

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        item.click();
      }
    });
  }

  bindNavigation(desktopNav, ".desktop-nav-element");
  bindNavigation(mobileNav, ".mobile-nav-element");

  if (aboutButton) {
    aboutButton.addEventListener("click", function () {
      navigateTo(1);
    });
  }

  updateNavigation(currentPage);
  document.body.classList.toggle("home-page", currentPage === 0);
  pages.forEach(function (page, index) {
    if (index === currentPage) {
      page.classList.add("page--current");
      page.setAttribute("aria-current", "page");
      page.removeAttribute("aria-hidden");
    } else {
      page.classList.remove("page--current");
      page.removeAttribute("aria-current");
      page.setAttribute("aria-hidden", "true");
    }
  });

  // Keep the active section in the URL so reloads and shared links restore it.
  if (pageFromHash() < 0) {
    window.history.replaceState({ page: pages[currentPage].id }, "", "#" + pages[currentPage].id);
  }

  window.addEventListener("popstate", function () {
    navigateTo(pageIndexFromLocation(), false);
  });
})();
