export const HOME_ONLY_LOCK = `
(function() {

  function isHome(url) {
    if (!url) return true;

    url = url.toLowerCase();

    return (
      url === "/" ||
      url.endsWith("/") ||
      url.includes("/home") ||
      url === window.location.origin.toLowerCase() + "/"
    );
  }

  function forceHome() {
    const current = window.location.href;

    if (!isHome(current)) {
      console.log("🚫 Blocked:", current);
      window.location.href = "/";
    }
  }

  function blockClicks() {
    document.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function(e) {
        const href = link.href;

        if (!isHome(href)) {
          e.preventDefault();
          e.stopPropagation();
          forceHome();
        }
      });
    });
  }

  // 🔥 Override navigation APIs
  const originalPushState = history.pushState;
  history.pushState = function() {
    originalPushState.apply(this, arguments);
    setTimeout(forceHome, 50);
  };

  const originalReplaceState = history.replaceState;
  history.replaceState = function() {
    originalReplaceState.apply(this, arguments);
    setTimeout(forceHome, 50);
  };

  window.addEventListener("popstate", forceHome);

  // Run everything
  setInterval(forceHome, 500); // continuous check (important for Shopify)
  blockClicks();

  const observer = new MutationObserver(blockClicks);
  observer.observe(document.body, { childList: true, subtree: true });

  console.log("🏠 Home lock active");

})();
`;
