export const CART_NAVIGATION_LOCK_SCRIPT = `
(function() {
  function isHome(url) {
    url = url.toLowerCase();

    return (
      url === window.location.origin.toLowerCase() ||   // https://domain.com
      url === window.location.origin.toLowerCase() + '/' || // https://domain.com/
      url.endsWith('/home') ||
      url === '/'
    );
  }

  function enforceRestriction() {
    const currentUrl = window.location.href.toLowerCase();

    if (isHome(currentUrl)) {
      console.log("🚫 Homepage blocked:", currentUrl);

      // ✅ Redirect back to cart
      window.location.href = '/cart';
    }
  }

  // 🔁 Run on load
  enforceRestriction();

  // 🔁 Handle SPA navigation
  const pushState = history.pushState;
  history.pushState = function() {
    pushState.apply(history, arguments);
    setTimeout(enforceRestriction, 100);
  };

  const replaceState = history.replaceState;
  history.replaceState = function() {
    replaceState.apply(history, arguments);
    setTimeout(enforceRestriction, 100);
  };

  // 🔁 Back/forward
  window.addEventListener('popstate', enforceRestriction);

  // 🔁 Click interception (only block homepage links)
  document.addEventListener('click', function(e) {
    let el = e.target;

    while (el && el.tagName !== 'A') {
      el = el.parentElement;
    }

    if (el && el.href) {
      const url = el.href.toLowerCase();

      if (isHome(url)) {
        e.preventDefault();
        e.stopPropagation();

        console.log("🚫 Blocked homepage click:", url);

        window.location.href = '/cart';
      }
    }
  }, true);

})();
`;
export const ACCOUNT_NAVIGATION_LOCK_SCRIPT = `
(function() {
  function isHome(url) {
    url = url.toLowerCase();
    const origin = window.location.origin.toLowerCase();

    return (
      url === origin ||
      url === origin + '/' ||
      url.endsWith('/home') ||
      url === '/'
    );
  }

  function enforceRestriction() {
    const currentUrl = window.location.href.toLowerCase();

    if (isHome(currentUrl)) {
      console.log("🚫 Homepage blocked:", currentUrl);

      // Redirect to account instead
      window.location.href = '/account/login?return_url=/cart';
    }
  }

  // Run on load
  enforceRestriction();

  // Handle SPA navigation
  const pushState = history.pushState;
  history.pushState = function() {
    pushState.apply(history, arguments);
    setTimeout(enforceRestriction, 100);
  };
  const replaceState = history.replaceState;
  history.replaceState = function() {
    replaceState.apply(history, arguments);
    setTimeout(enforceRestriction, 100);
  };

  // Back/forward navigation
  window.addEventListener('popstate', enforceRestriction);

  // Click interception
  document.addEventListener('click', function(e) {
    let el = e.target;

    while (el && el.tagName !== 'A') {
      el = el.parentElement;
    }

    if (el && el.href) {
      const url = el.href.toLowerCase();

      if (isHome(url)) {
        e.preventDefault();
        e.stopPropagation();

        console.log("🚫 Blocked homepage click:", url);

        window.location.href = '/account/login';
      }
    }
  }, true);

})();
`;
