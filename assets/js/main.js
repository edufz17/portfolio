(function () {
  "use strict";

  // Old bookmarks pointed at sections of index.html.
  if (document.body.dataset.page === "home") {
    function openLegacySection() {
      let section = location.hash.slice(1);
      // Old links to the retired project now open the project list.
      if (/^(project|repo)-p2$/.test(section)) section = "projects";
      let destination;
      if (["about", "projects", "certificates", "skills", "education"].includes(section)) {
        destination = section + ".html";
      } else if (/^(project|repo)-p[13]$/.test(section)) {
        destination = "projects.html";
      } else if (/^(cert|pdf)-(stanford|pythonBackend|cambridge)$/.test(section)) {
        destination = "certificates.html";
      } else {
        return false;
      }
      const url = new URL(destination, location.href);
      url.search = location.search;
      if (destination !== section + ".html") url.hash = section;
      location.replace(url.href);
      return true;
    }
    if (openLegacySection()) return;
    window.addEventListener("hashchange", openLegacySection);
  }

  window.portfolioI18n?.initI18n();
  document.getElementById("year").textContent = new Date().getFullYear();

  const header = document.querySelector(".masthead");
  const menuButton = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const compact = matchMedia("(max-width: 58rem)");

  function setMenuOpen(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("hidden", !open);
  }

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
  });
  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  function dismissOutside(event) {
    if (!header.contains(event.target)) setMenuOpen(false);
  }
  document.addEventListener("click", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
  compact.addEventListener("change", () => setMenuOpen(false));
  window.addEventListener("pagehide", () => setMenuOpen(false));
  header.classList.add("menu-ready");
})();
