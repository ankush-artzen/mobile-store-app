export const HIDE_FOOTER_SCRIPT = `
(function() {
  try {
    const url = window.location.href.toLowerCase();

    // 🚫 Skip checkout
    if (url.includes('checkout')) return;

    // ✅ Elements to hide (footer + header actions)
    const selectors = [
      // FOOTER
      'footer',
      '.footer',
      '#footer',
      '.shopify-section-footer',
      '[role="contentinfo"]',

      // HEADER ACTIONS (NEW 🔥)
      '.site-header-actions',
      '.site-header-actions__account-link'
    ];

    function isImportant(el) {
      if (!el) return true;

      const className = el.className?.toLowerCase() || '';

      // 🛡️ Protect important UI
      if (
        className.includes('cart') ||
        className.includes('drawer') ||
        className.includes('modal') ||
        className.includes('rebuy')
      ) {
        return true;
      }

      return false;
    }

    function hideElements() {
      selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
          if (!el) return;
          if (isImportant(el)) return;

          el.style.setProperty('display', 'none', 'important');

          // Hide empty parent section
          let parent = el.parentElement;
          while (parent && parent.classList) {
            if (parent.classList.contains('shopify-section')) {
              const hasOtherContent = Array.from(parent.children).some(
                child => child !== el && child.offsetHeight > 0
              );
              if (!hasOtherContent) {
                parent.style.setProperty('display', 'none', 'important');
              }
            }
            parent = parent.parentElement;
          }
        });
      });
    }

    // 🚀 Run immediately
    if (document.documentElement) {
      hideElements();
    }

    document.addEventListener('DOMContentLoaded', hideElements);
    window.addEventListener('load', hideElements);

    setTimeout(hideElements, 0);
    setTimeout(hideElements, 100);
    setTimeout(hideElements, 500);

    // 👀 Observe DOM changes
    let timeout;
    const observer = new MutationObserver(() => {
      clearTimeout(timeout);
      timeout = setTimeout(hideElements, 50);
    });

    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, {
          childList: true,
          subtree: true
        });
      });
    }

  } catch (e) {
    console.log("Hide script error:", e);
  }
})();
true;
`;
