// export const HIDE_FOOTER_SCRIPT = `
//   (function() {
//     function hideFooter() {
//       const selectors = [
//         'footer',
//         '.footer',
//         '#footer',
//         '.shopify-section-footer',
//         '[id*="footer"]',
//         '[class*="footer"]'
//       ];

//       selectors.forEach(selector => {
//         document.querySelectorAll(selector).forEach(el => {
//           el.style.display = 'none';
//         });
//       });
//     }

//     hideFooter();
//     setTimeout(hideFooter, 1000);
//     setTimeout(hideFooter, 2000);

//     const observer = new MutationObserver(() => {
//       hideFooter();
//     });

//     observer.observe(document.body, {
//       childList: true,
//       subtree: true
//     });
//   })();
//   true;
// `;

// latest
// export const HIDE_FOOTER_SCRIPT = `
// (function() {
//   try {
//     const url = window.location.href.toLowerCase();

//     // 🚫 Skip checkout
//     if (url.includes('checkout')) return;

//     console.log("✨ Footer cleanup running...");

//     const selectors = [
//       'footer',
//       '.footer',
//       '#footer',
//       '.shopify-section-footer',
//       '[role="contentinfo"]'
//     ];

//     function isImportant(el) {
//       if (!el) return true;

//       const className = el.className?.toLowerCase() || '';

//       // 🛡️ Protect important UI only (not everything)
//       if (
//         className.includes('cart') ||
//         className.includes('drawer') ||
//         className.includes('modal') ||
//         className.includes('rebuy')
//       ) {
//         return true;
//       }

//       return false;
//     }

//     function hideFooters() {
//       selectors.forEach(selector => {
//         document.querySelectorAll(selector).forEach(el => {
//           if (!el) return;

//           if (isImportant(el)) return;

//           // ✅ Force hide
//           el.style.setProperty('display', 'none', 'important');
//         });
//       });
//     }

//     // Run multiple times (important for Shopify)
//     hideFooters();
//     document.addEventListener('DOMContentLoaded', hideFooters);
//     window.addEventListener('load', () => setTimeout(hideFooters, 200));

//     // Observe dynamic changes
//     let timeout;
//     const observer = new MutationObserver(() => {
//       clearTimeout(timeout);
//       timeout = setTimeout(hideFooters, 200);
//     });

//     if (document.body) {
//       observer.observe(document.body, {
//         childList: true,
//         subtree: true
//       });
//     }

//     setTimeout(() => observer.disconnect(), 10000);

//   } catch (e) {
//     console.log("Footer script error");
//   }
// })();
// true;
// `;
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
// export const HIDE_FOOTER_SCRIPT = `
// (function() {
//   try {
//     const url = window.location.href.toLowerCase();

//     // 🚫 Skip checkout
//     if (url.includes('checkout')) return;

//     // ✅ IMMEDIATE HIDE - This runs before DOM is fully loaded
//     const selectors = [
//       'footer',
//       '.footer',
//       '#footer',
//       '.shopify-section-footer',
//       '[role="contentinfo"]'
//     ];

//     function isImportant(el) {
//       if (!el) return true;

//       const className = el.className?.toLowerCase() || '';

//       // 🛡️ Protect important UI only (not everything)
//       if (
//         className.includes('cart') ||
//         className.includes('drawer') ||
//         className.includes('modal') ||
//         className.includes('rebuy')
//       ) {
//         return true;
//       }

//       return false;
//     }

//     function hideFooters() {
//       selectors.forEach(selector => {
//         document.querySelectorAll(selector).forEach(el => {
//           if (!el) return;
//           if (isImportant(el)) return;

//           // ✅ Force hide with multiple methods
//           el.style.setProperty('display', 'none', 'important');

//           // Also hide any parent sections that might contain only the footer
//           let parent = el.parentElement;
//           while (parent && parent.classList) {
//             if (parent.classList.contains('shopify-section')) {
//               const hasOtherContent = Array.from(parent.children).some(
//                 child => child !== el && child.offsetHeight > 0
//               );
//               if (!hasOtherContent) {
//                 parent.style.setProperty('display', 'none', 'important');
//               }
//             }
//             parent = parent.parentElement;
//           }
//         });
//       });
//     }

//     // 🚀 CRITICAL: Hide immediately if elements already exist
//     if (document.documentElement) {
//       hideFooters();
//     }

//     // Run on DOMContentLoaded and load
//     document.addEventListener('DOMContentLoaded', hideFooters);
//     window.addEventListener('load', hideFooters);

//     // Also run after a short delay to catch lazy-loaded footers
//     setTimeout(hideFooters, 0);
//     setTimeout(hideFooters, 100);
//     setTimeout(hideFooters, 500);

//     // Observe dynamic changes
//     let timeout;
//     const observer = new MutationObserver(() => {
//       clearTimeout(timeout);
//       timeout = setTimeout(hideFooters, 50); // Faster response
//     });

//     if (document.body) {
//       observer.observe(document.body, {
//         childList: true,
//         subtree: true
//       });
//     } else {
//       // If body doesn't exist yet, wait for it
//       document.addEventListener('DOMContentLoaded', () => {
//         observer.observe(document.body, {
//           childList: true,
//           subtree: true
//         });
//       });
//     }

//     // Optional: Keep observer running longer or indefinitely
//     // setTimeout(() => observer.disconnect(), 30000); // Increase or remove

//   } catch (e) {
//     console.log("Footer script error:", e);
//   }
// })();
// true;
// `;
// export const HIDE_FOOTER_SCRIPT = `
// (function() {
//   try {
//     const url = window.location.href.toLowerCase();

//     // 🚫 Skip checkout (VERY IMPORTANT)
//     if (url.includes('checkout')) {
//       return;
//     }

//     console.log("✨ Creating a cleaner, more focused shopping experience...");

//     const selectors = [
//       'footer',
//       '.footer',
//       '#footer',
//       '.shopify-section-footer',
//       '[role="contentinfo"]',
//       '.site-footer',
//       '.main-footer',
//       '.footer-section'
//     ];

//     let removedCount = 0;
//     let protectedCount = 0;

//     function preserveFooterContent() {
//       // Gently find and remove footers while preserving chat and important elements
//       selectors.forEach(selector => {
//         document.querySelectorAll(selector).forEach(el => {
//           if (!el) return;

//           // 💬 Protect chat elements - they help your customers
//           const id = el.id?.toLowerCase() || '';
//           const cls = el.className?.toLowerCase() || '';
//           const hasChat = id.includes('chat') || cls.includes('chat');

//           if (hasChat) {
//             protectedCount++;
//             return;
//           }

//           // 📝 Capture any important content before removal (for analytics)
//           const footerText = el.innerText?.slice(0, 100) || '';
//           if (footerText && !el.hasAttribute('data-footer-preserved')) {
//             el.setAttribute('data-footer-preserved', 'true');
//             removedCount++;
//           }

//           // ✨ Smooth removal with a gentle transition
//           if (el.style) {
//             el.style.transition = 'opacity 0.2s ease-out';
//             el.style.opacity = '0';
//             setTimeout(() => {
//               if (el && el.remove) el.remove();
//             }, 200);
//           } else {
//             el.remove();
//           }
//         });
//       });

//       if (removedCount > 0) {
//         console.log(\`💖 Cleaned up \${removedCount} footer element(s) to give you more space to focus on what matters\`);
//       }
//     }

//     // Create a more forgiving removal function
//     function gentlyRemoveFooters() {
//       try {
//         preserveFooterContent();
//       } catch (err) {
//         // Silently handle errors - we don't want to disrupt the user experience
//         console.log("🤗 Taking a gentle approach to cleanup");
//       }
//     }

//     // Run immediately with care
//     gentlyRemoveFooters();

//     // Wait for the page to be fully present
//     if (document.readyState === 'loading') {
//       document.addEventListener('DOMContentLoaded', gentlyRemoveFooters);
//     } else {
//       gentlyRemoveFooters();
//     }

//     // Handle lazy-loaded content with patience
//     window.addEventListener('load', () => {
//       setTimeout(gentlyRemoveFooters, 100);
//     });

//     // Observe changes but don't be aggressive
//     let observerTimeout;
//     const observer = new MutationObserver((mutations) => {
//       // Debounce to avoid excessive processing
//       if (observerTimeout) clearTimeout(observerTimeout);
//       observerTimeout = setTimeout(() => {
//         gentlyRemoveFooters();
//       }, 150);
//     });

//     if (document.body) {
//       observer.observe(document.body, {
//         childList: true,
//         subtree: true,
//         attributes: false,
//         characterData: false
//       });
//     }

//     // Clean up after 10 seconds to prevent memory issues
//     setTimeout(() => {
//       if (observer) observer.disconnect();
//       console.log("🌸 Footer cleanup complete - enjoy your focused experience!");
//     }, 10000);

//   } catch (e) {
//     // Soft error handling - never let this affect the user's experience
//     console.log("💫 Making space for what matters most");
//   }
// })();
// true;
// `;

// export const HIDE_FOOTER_SCRIPT = `
// (function() {
//   // Check if we're on a checkout page - if yes, exit immediately
//   const currentUrl = window.location.href.toLowerCase();
//   const isCheckoutPage = currentUrl.includes('/checkout') ||
//                          currentUrl.includes('checkout') ||
//                          currentUrl.includes('checkouts/') ||
//                          currentUrl.includes('/cart/checkout');

//   if (isCheckoutPage) {
//     console.log("🚫 Footer blocker: Checkout page detected, skipping execution");
//     return;
//   }

//   console.log("🚀 Footer blocker starting...");

//   // Function to ensure Shopify chat remains visible
// function preserveShopifyChat() {
//   const chatSelectors = [
//     '#shopify-chat',
//     '.chat-app',
//     '.chat-app--is-mobile',
//     '[class*="chat"]',
//     '[id*="chat"]'
//   ];

//   chatSelectors.forEach(selector => {
//     const elements = document.querySelectorAll(selector);

//     elements.forEach(el => {
//       if (!el) return;

//       console.log("💬 Preserving chat element:", selector);

//       el.style.display = 'block';
//       el.style.visibility = 'visible';
//       el.style.opacity = '1';
//       el.style.pointerEvents = 'auto';
//       el.style.zIndex = '999999';

//       el.removeAttribute('hidden');
//       el.removeAttribute('aria-hidden');
//     });
//   });
// }

//   // Super aggressive selectors - leave no stone unturned
//   const selectors = [
//     'footer',
//     '.footer',
//     '#footer',
//     '.shopify-section-footer',
//     '[id*="footer"]',
//     '[class*="footer"]',
//     '[role="contentinfo"]',
//     '.site-footer',
//     '.Footer',
//     '.footer-wrapper',
//     '.footer-section',
//     '.footer-container',
//     'div[class*="Footer"]',
//     'section[class*="footer"]',
//     '.main-footer',
//     '.page-footer',
//     '.global-footer',
//     '.footer__inner',
//     '.footer-content',
//     '.footer-widgets',
//     '.footer-bottom',
//     '.copyright',
//     '.shopify-section--footer',
//     '.footer__section',
//     '.footer__block',
//     '.footer__copyright',
//     '.footer__social',
//     '.footer__menu',
//     '.footer__links',
//     '.footer__bottom',
//     '[data-footer]',
//     '.footer--sticky',
//     '.footer--fixed',
//     '.footer--absolute',
//     '.sticky-footer',
//     '.fixed-footer',
//     '.footer-bar',
//     '.footer-panel',
//     '.footer-area',
//     '#shopify-section-footer',
//     '#shopify-section-footer-classic',
//     '#shopify-section-footer-newsletter',
//     '.section-footer',
//     '.footer-section__content',
//     '.footer__content',
//     '.footer__content-wrapper'
//   ];

//   // Track removed elements to prevent duplicates
//   const removedElements = new WeakSet();
//   let styleInjected = false;

//   // 🚀 ULTRA AGGRESSIVE REMOVAL
//   function nuclearRemove() {
//     let removedCount = 0;

//     // Try all selectors
//     selectors.forEach(sel => {
//       try {
//         const elements = document.querySelectorAll(sel);
//         elements.forEach(el => {
//           if (el && !removedElements.has(el)) {
//             // Don't remove if this is the Shopify chat element
//             if (el.id === 'shopify-chat') {
//               return;
//             }
//             removedElements.add(el);
//             removedCount++;

//             // Multiple removal strategies
//             if (el.parentNode) {
//               el.parentNode.removeChild(el);
//             }

//             // Also try to remove by outerHTML (nuclear option)
//             try {
//               el.outerHTML = '';
//             } catch(e) {}
//           }
//         });
//       } catch(e) {}
//     });

//     // Scan all elements at bottom of page
//     const allDivs = document.querySelectorAll('div, section, aside');
//     allDivs.forEach(el => {
//       try {
//         // Skip if this is the Shopify chat element
//         if (el.id === 'shopify-chat') {
//           return;
//         }

//         const rect = el.getBoundingClientRect();
//         const isAtBottom = rect.bottom >= window.innerHeight - 50;
//         const hasFooterText = el.innerText && (
//           el.innerText.includes('©') ||
//           el.innerText.includes('Privacy') ||
//           el.innerText.includes('Terms') ||
//           el.innerText.toLowerCase().includes('contact') ||
//           el.innerText.toLowerCase().includes('support')
//         );

//         if ((isAtBottom && hasFooterText) && !removedElements.has(el)) {
//           removedElements.add(el);
//           removedCount++;
//           if (el.parentNode) el.parentNode.removeChild(el);
//         }
//       } catch(e) {}
//     });

//     if (removedCount > 0) {
//       console.log(\`✅ Removed \${removedCount} footer elements\`);
//     }

//     // Always preserve Shopify chat after removal
//     preserveShopifyChat();

//     return removedCount;
//   }

//   // 🚀 CSS NUCLEAR OPTION
//   function injectNuclearCSS() {
//     if (styleInjected) return;

//     const style = document.createElement('style');
//     style.id = 'nuclear-footer-killer';
//     style.innerHTML = \`
//       /* Kill all footers except Shopify chat */
//       footer,
//       .footer,
//       #footer,
//       [id*="footer"]:not(#shopify-chat),
//       [class*="footer"],
//       [role="contentinfo"],
//       .site-footer,
//       .Footer,
//       .footer-wrapper,
//       .footer-section,
//       .footer-container,
//       .main-footer,
//       .page-footer,
//       .global-footer,
//       .shopify-section--footer,
//       .footer__inner,
//       .footer-content,
//       .footer-widgets,
//       .footer-bottom,
//       .copyright,
//       #shopify-section-footer,
//       [data-footer],
//       div:last-child,
//       section:last-child {
//         display: none !important;
//         visibility: hidden !important;
//         height: 0 !important;
//         min-height: 0 !important;
//         max-height: 0 !important;
//         width: 0 !important;
//         overflow: hidden !important;
//         pointer-events: none !important;
//         opacity: 0 !important;
//         position: fixed !important;
//         bottom: -9999px !important;
//         left: -9999px !important;
//         margin: 0 !important;
//         padding: 0 !important;
//         border: 0 !important;
//         z-index: -9999 !important;
//       }

//       /* Ensure Shopify chat remains visible */
//       #shopify-chat {
//         display: block !important;
//         visibility: visible !important;
//         opacity: 1 !important;
//         position: fixed !important;
//         pointer-events: auto !important;
//         height: auto !important;
//         width: auto !important;
//         overflow: visible !important;
//         z-index: 999999 !important;
//         bottom: 20px !important;
//         right: 20px !important;
//         margin: 0 !important;
//         padding: 0 !important;
//         border: none !important;
//       }

//       /* Remove body padding/margin */
//       body {
//         margin-bottom: 0 !important;
//         padding-bottom: 0 !important;
//         min-height: auto !important;
//       }

//       /* Kill any sticky elements at bottom */
//       [style*="fixed"],
//       [style*="sticky"] {
//         bottom: auto !important;
//       }

//       /* Hide last child if it's likely a footer, but not if it's Shopify chat */
//       body > :last-child:not(#shopify-chat),
//       main + *:not(#shopify-chat),
//       .main-content + *:not(#shopify-chat) {
//         display: none !important;
//       }
//     \`;
//     document.head.appendChild(style);
//     styleInjected = true;
//     console.log("🎨 Nuclear CSS injected");
//   }

//   // 🚀 Intercept DOM mutations at the highest level
//   function hijackAppendChild() {
//     const originalAppendChild = Node.prototype.appendChild;
//     const originalInsertBefore = Node.prototype.insertBefore;

//     Node.prototype.appendChild = function(child) {
//       if (child && child.nodeType === 1) {
//         const tagName = child.tagName?.toLowerCase();
//         const className = child.className?.toLowerCase();
//         const id = child.id?.toLowerCase();

//         // Always allow Shopify chat
//         if (id === 'shopify-chat') {
//           const result = originalAppendChild.call(this, child);
//           setTimeout(() => preserveShopifyChat(), 0);
//           return result;
//         }

//         // Check if this is a footer
//         if (tagName === 'footer' ||
//             (className && className.includes('footer')) ||
//             (id && id.includes('footer'))) {
//           console.log("🛑 Blocked footer from being added:", tagName, className);
//           return child; // Return without appending
//         }
//       }
//       return originalAppendChild.call(this, child);
//     };

//     Node.prototype.insertBefore = function(child, ref) {
//       if (child && child.nodeType === 1) {
//         const tagName = child.tagName?.toLowerCase();
//         const className = child.className?.toLowerCase();
//         const id = child.id?.toLowerCase();

//         // Always allow Shopify chat
//         if (id === 'shopify-chat') {
//           const result = originalInsertBefore.call(this, child, ref);
//           setTimeout(() => preserveShopifyChat(), 0);
//           return result;
//         }

//         if (tagName === 'footer' ||
//             (className && className.includes('footer')) ||
//             (id && id.includes('footer'))) {
//           console.log("🛑 Blocked footer from being inserted");
//           return child;
//         }
//       }
//       return originalInsertBefore.call(this, child, ref);
//     };

//     console.log("🔒 DOM methods hijacked");
//   }

//   // 🚀 Run everything immediately
//   function init() {
//     injectNuclearCSS();
//     nuclearRemove();
//     hijackAppendChild();

//     // Run multiple times with increasing delays
//     const delays = [0, 10, 50, 100, 200, 500, 1000, 2000, 3000, 5000];
//     delays.forEach(delay => {
//       setTimeout(() => {
//         nuclearRemove();
//       }, delay);
//     });

//     // Continuous monitoring
//     let lastHeight = 0;
//     setInterval(() => {
//       nuclearRemove();

//       // Check if page height changed (new content loaded)
//       const currentHeight = document.body.scrollHeight;
//       if (Math.abs(currentHeight - lastHeight) > 100) {
//         console.log("📏 Page height changed, checking for footers");
//         setTimeout(() => nuclearRemove(), 50);
//         lastHeight = currentHeight;
//       }
//     }, 300);

//     // Monitor scroll and re-check
//     let scrollTimeout;
//     window.addEventListener('scroll', () => {
//       clearTimeout(scrollTimeout);
//       scrollTimeout = setTimeout(() => nuclearRemove(), 50);
//     }, { passive: true });

//     // Monitor for new content via MutationObserver
//     const observer = new MutationObserver((mutations) => {
//       let needsCheck = false;
//       for (const mutation of mutations) {
//         if (mutation.addedNodes.length > 0) {
//           needsCheck = true;
//           // Check if Shopify chat was added
//           mutation.addedNodes.forEach(node => {
//             if (node.nodeType === 1 && (node.id === 'shopify-chat' || node.querySelector('#shopify-chat'))) {
//               setTimeout(() => preserveShopifyChat(), 0);
//             }
//           });
//           break;
//         }
//       }
//       if (needsCheck) {
//         setTimeout(() => nuclearRemove(), 0);
//         setTimeout(() => nuclearRemove(), 50);
//       }
//     });

//     if (document.body) {
//       observer.observe(document.body, {
//         childList: true,
//         subtree: true,
//         attributes: true
//       });
//     } else {
//       document.addEventListener('DOMContentLoaded', () => {
//         observer.observe(document.body, {
//           childList: true,
//           subtree: true,
//           attributes: true
//         });
//       });
//     }

//     console.log("✅ Footer killer fully armed");
//   }

//   // Start immediately
//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', init);
//   } else {
//     init();
//   }

//   // Also try to run before content loads
//   if (document.head) {
//     injectNuclearCSS();
//   }

// })();
// true;
// `;
// export const HIDE_FOOTER_SCRIPT = `
// (function() {
//   // Check if we're on a checkout page - if yes, exit immediately
//   const currentUrl = window.location.href.toLowerCase();
//   const isCheckoutPage = currentUrl.includes('/checkout') ||
//                          currentUrl.includes('checkout') ||
//                          currentUrl.includes('checkouts/') ||
//                          currentUrl.includes('/cart/checkout');

//   if (isCheckoutPage) {
//     console.log("🚫 Footer blocker: Checkout page detected, skipping execution");
//     return;
//   }

//   console.log("🚀 Footer blocker starting...");

//   // Super aggressive selectors - leave no stone unturned
//   const selectors = [
//     'footer',
//     '.footer',
//     '#footer',
//     '.shopify-section-footer',
//     '[id*="footer"]',
//     '[class*="footer"]',
//     '[role="contentinfo"]',
//     '.site-footer',
//     '.Footer',
//     '.footer-wrapper',
//     '.footer-section',
//     '.footer-container',
//     'div[class*="Footer"]',
//     'section[class*="footer"]',
//     '.main-footer',
//     '.page-footer',
//     '.global-footer',
//     '.footer__inner',
//     '.footer-content',
//     '.footer-widgets',
//     '.footer-bottom',
//     '.copyright',
//     '.shopify-section--footer',
//     '.footer__section',
//     '.footer__block',
//     '.footer__copyright',
//     '.footer__social',
//     '.footer__menu',
//     '.footer__links',
//     '.footer__bottom',
//     '[data-footer]',
//     '.footer--sticky',
//     '.footer--fixed',
//     '.footer--absolute',
//     '.sticky-footer',
//     '.fixed-footer',
//     '.footer-bar',
//     '.footer-panel',
//     '.footer-area',
//     '#shopify-section-footer',
//     '#shopify-section-footer-classic',
//     '#shopify-section-footer-newsletter',
//     '.section-footer',
//     '.footer-section__content',
//     '.footer__content',
//     '.footer__content-wrapper'
//   ];

//   // Track removed elements to prevent duplicates
//   const removedElements = new WeakSet();
//   let styleInjected = false;

//   // 🚀 ULTRA AGGRESSIVE REMOVAL
//   function nuclearRemove() {
//     let removedCount = 0;

//     // Try all selectors
//     selectors.forEach(sel => {
//       try {
//         const elements = document.querySelectorAll(sel);
//         elements.forEach(el => {
//           if (el && !removedElements.has(el)) {
//             removedElements.add(el);
//             removedCount++;

//             // Multiple removal strategies
//             if (el.parentNode) {
//               el.parentNode.removeChild(el);
//             }

//             // Also try to remove by outerHTML (nuclear option)
//             try {
//               el.outerHTML = '';
//             } catch(e) {}
//           }
//         });
//       } catch(e) {}
//     });

//     // Scan all elements at bottom of page
//     const allDivs = document.querySelectorAll('div, section, aside');
//     allDivs.forEach(el => {
//       try {
//         const rect = el.getBoundingClientRect();
//         const isAtBottom = rect.bottom >= window.innerHeight - 50;
//         const hasFooterText = el.innerText && (
//           el.innerText.includes('©') ||
//           el.innerText.includes('Privacy') ||
//           el.innerText.includes('Terms') ||
//           el.innerText.toLowerCase().includes('contact') ||
//           el.innerText.toLowerCase().includes('support')
//         );

//         if ((isAtBottom && hasFooterText) && !removedElements.has(el)) {
//           removedElements.add(el);
//           removedCount++;
//           if (el.parentNode) el.parentNode.removeChild(el);
//         }
//       } catch(e) {}
//     });

//     if (removedCount > 0) {
//       console.log(\`✅ Removed \${removedCount} footer elements\`);
//     }

//     return removedCount;
//   }

//   // 🚀 CSS NUCLEAR OPTION
//   function injectNuclearCSS() {
//     if (styleInjected) return;

//     const style = document.createElement('style');
//     style.id = 'nuclear-footer-killer';
//     style.innerHTML = \`
//       /* Kill all footers */
//       footer,
//       .footer,
//       #footer,
//       [id*="footer"],
//       [class*="footer"],
//       [role="contentinfo"],
//       .site-footer,
//       .Footer,
//       .footer-wrapper,
//       .footer-section,
//       .footer-container,
//       .main-footer,
//       .page-footer,
//       .global-footer,
//       .shopify-section--footer,
//       .footer__inner,
//       .footer-content,
//       .footer-widgets,
//       .footer-bottom,
//       .copyright,
//       #shopify-section-footer,
//       [data-footer],
//       div:last-child,
//       section:last-child {
//         display: none !important;
//         visibility: hidden !important;
//         height: 0 !important;
//         min-height: 0 !important;
//         max-height: 0 !important;
//         width: 0 !important;
//         overflow: hidden !important;
//         pointer-events: none !important;
//         opacity: 0 !important;
//         position: fixed !important;
//         bottom: -9999px !important;
//         left: -9999px !important;
//         margin: 0 !important;
//         padding: 0 !important;
//         border: 0 !important;
//         z-index: -9999 !important;
//       }

//       /* Remove body padding/margin */
//       body {
//         margin-bottom: 0 !important;
//         padding-bottom: 0 !important;
//         min-height: auto !important;
//       }

//       /* Kill any sticky elements at bottom */
//       [style*="fixed"],
//       [style*="sticky"] {
//         bottom: auto !important;
//       }

//       /* Hide last child if it's likely a footer */
//       body > :last-child,
//       main + *,
//       .main-content + * {
//         display: none !important;
//       }
//     \`;
//     document.head.appendChild(style);
//     styleInjected = true;
//     console.log("🎨 Nuclear CSS injected");
//   }

//   // 🚀 Intercept DOM mutations at the highest level
//   function hijackAppendChild() {
//     const originalAppendChild = Node.prototype.appendChild;
//     const originalInsertBefore = Node.prototype.insertBefore;

//     Node.prototype.appendChild = function(child) {
//       if (child && child.nodeType === 1) {
//         const tagName = child.tagName?.toLowerCase();
//         const className = child.className?.toLowerCase();
//         const id = child.id?.toLowerCase();

//         // Check if this is a footer
//         if (tagName === 'footer' ||
//             (className && className.includes('footer')) ||
//             (id && id.includes('footer'))) {
//           console.log("🛑 Blocked footer from being added:", tagName, className);
//           return child; // Return without appending
//         }
//       }
//       return originalAppendChild.call(this, child);
//     };

//     Node.prototype.insertBefore = function(child, ref) {
//       if (child && child.nodeType === 1) {
//         const tagName = child.tagName?.toLowerCase();
//         const className = child.className?.toLowerCase();
//         const id = child.id?.toLowerCase();

//         if (tagName === 'footer' ||
//             (className && className.includes('footer')) ||
//             (id && id.includes('footer'))) {
//           console.log("🛑 Blocked footer from being inserted");
//           return child;
//         }
//       }
//       return originalInsertBefore.call(this, child, ref);
//     };

//     console.log("🔒 DOM methods hijacked");
//   }

//   // 🚀 Run everything immediately
//   function init() {
//     injectNuclearCSS();
//     nuclearRemove();
//     hijackAppendChild();

//     // Run multiple times with increasing delays
//     const delays = [0, 10, 50, 100, 200, 500, 1000, 2000, 3000, 5000];
//     delays.forEach(delay => {
//       setTimeout(() => {
//         nuclearRemove();
//       }, delay);
//     });

//     // Continuous monitoring
//     let lastHeight = 0;
//     setInterval(() => {
//       nuclearRemove();

//       // Check if page height changed (new content loaded)
//       const currentHeight = document.body.scrollHeight;
//       if (Math.abs(currentHeight - lastHeight) > 100) {
//         console.log("📏 Page height changed, checking for footers");
//         setTimeout(() => nuclearRemove(), 50);
//         lastHeight = currentHeight;
//       }
//     }, 300);

//     // Monitor scroll and re-check
//     let scrollTimeout;
//     window.addEventListener('scroll', () => {
//       clearTimeout(scrollTimeout);
//       scrollTimeout = setTimeout(() => nuclearRemove(), 50);
//     }, { passive: true });

//     // Monitor for new content via MutationObserver
//     const observer = new MutationObserver((mutations) => {
//       let needsCheck = false;
//       for (const mutation of mutations) {
//         if (mutation.addedNodes.length > 0) {
//           needsCheck = true;
//           break;
//         }
//       }
//       if (needsCheck) {
//         setTimeout(() => nuclearRemove(), 0);
//         setTimeout(() => nuclearRemove(), 50);
//       }
//     });

//     if (document.body) {
//       observer.observe(document.body, {
//         childList: true,
//         subtree: true,
//         attributes: true
//       });
//     } else {
//       document.addEventListener('DOMContentLoaded', () => {
//         observer.observe(document.body, {
//           childList: true,
//           subtree: true,
//           attributes: true
//         });
//       });
//     }

//     console.log("✅ Footer killer fully armed");
//   }

//   // Start immediately
//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', init);
//   } else {
//     init();
//   }

//   // Also try to run before content loads
//   if (document.head) {
//     injectNuclearCSS();
//   }

// })();
// true;
// `;
// export const HIDE_FOOTER_SCRIPT = `
// (function() {
//   console.log("🚀 Footer blocker starting...");

//   // Super aggressive selectors - leave no stone unturned
//   const selectors = [
//     'footer',
//     '.footer',
//     '#footer',
//     '.shopify-section-footer',
//     '[id*="footer"]',
//     '[class*="footer"]',
//     '[role="contentinfo"]',
//     '.site-footer',
//     '.Footer',
//     '.footer-wrapper',
//     '.footer-section',
//     '.footer-container',
//     'div[class*="Footer"]',
//     'section[class*="footer"]',
//     '.main-footer',
//     '.page-footer',
//     '.global-footer',
//     '.footer__inner',
//     '.footer-content',
//     '.footer-widgets',
//     '.footer-bottom',
//     '.copyright',
//     '.shopify-section--footer',
//     '.footer__section',
//     '.footer__block',
//     '.footer__copyright',
//     '.footer__social',
//     '.footer__menu',
//     '.footer__links',
//     '.footer__bottom',
//     '[data-footer]',
//     '.footer--sticky',
//     '.footer--fixed',
//     '.footer--absolute',
//     '.sticky-footer',
//     '.fixed-footer',
//     '.footer-bar',
//     '.footer-panel',
//     '.footer-area',
//     '#shopify-section-footer',
//     '#shopify-section-footer-classic',
//     '#shopify-section-footer-newsletter',
//     '.section-footer',
//     '.footer-section__content',
//     '.footer__content',
//     '.footer__content-wrapper'
//   ];

//   // Track removed elements to prevent duplicates
//   const removedElements = new WeakSet();
//   let styleInjected = false;

//   // 🚀 ULTRA AGGRESSIVE REMOVAL
//   function nuclearRemove() {
//     let removedCount = 0;

//     // Try all selectors
//     selectors.forEach(sel => {
//       try {
//         const elements = document.querySelectorAll(sel);
//         elements.forEach(el => {
//           if (el && !removedElements.has(el)) {
//             removedElements.add(el);
//             removedCount++;

//             // Multiple removal strategies
//             if (el.parentNode) {
//               el.parentNode.removeChild(el);
//             }

//             // Also try to remove by outerHTML (nuclear option)
//             try {
//               el.outerHTML = '';
//             } catch(e) {}
//           }
//         });
//       } catch(e) {}
//     });

//     // Scan all elements at bottom of page
//     const allDivs = document.querySelectorAll('div, section, aside');
//     allDivs.forEach(el => {
//       try {
//         const rect = el.getBoundingClientRect();
//         const isAtBottom = rect.bottom >= window.innerHeight - 50;
//         const hasFooterText = el.innerText && (
//           el.innerText.includes('©') ||
//           el.innerText.includes('Privacy') ||
//           el.innerText.includes('Terms') ||
//           el.innerText.toLowerCase().includes('contact') ||
//           el.innerText.toLowerCase().includes('support')
//         );

//         if ((isAtBottom && hasFooterText) && !removedElements.has(el)) {
//           removedElements.add(el);
//           removedCount++;
//           if (el.parentNode) el.parentNode.removeChild(el);
//         }
//       } catch(e) {}
//     });

//     if (removedCount > 0) {
//       console.log(\`✅ Removed \${removedCount} footer elements\`);
//     }

//     return removedCount;
//   }

//   // 🚀 CSS NUCLEAR OPTION
//   function injectNuclearCSS() {
//     if (styleInjected) return;

//     const style = document.createElement('style');
//     style.id = 'nuclear-footer-killer';
//     style.innerHTML = \`
//       /* Kill all footers */
//       footer,
//       .footer,
//       #footer,
//       [id*="footer"],
//       [class*="footer"],
//       [role="contentinfo"],
//       .site-footer,
//       .Footer,
//       .footer-wrapper,
//       .footer-section,
//       .footer-container,
//       .main-footer,
//       .page-footer,
//       .global-footer,
//       .shopify-section--footer,
//       .footer__inner,
//       .footer-content,
//       .footer-widgets,
//       .footer-bottom,
//       .copyright,
//       #shopify-section-footer,
//       [data-footer],
//       div:last-child,
//       section:last-child {
//         display: none !important;
//         visibility: hidden !important;
//         height: 0 !important;
//         min-height: 0 !important;
//         max-height: 0 !important;
//         width: 0 !important;
//         overflow: hidden !important;
//         pointer-events: none !important;
//         opacity: 0 !important;
//         position: fixed !important;
//         bottom: -9999px !important;
//         left: -9999px !important;
//         margin: 0 !important;
//         padding: 0 !important;
//         border: 0 !important;
//         z-index: -9999 !important;
//       }

//       /* Remove body padding/margin */
//       body {
//         margin-bottom: 0 !important;
//         padding-bottom: 0 !important;
//         min-height: auto !important;
//       }

//       /* Kill any sticky elements at bottom */
//       [style*="fixed"],
//       [style*="sticky"] {
//         bottom: auto !important;
//       }

//       /* Hide last child if it's likely a footer */
//       body > :last-child,
//       main + *,
//       .main-content + * {
//         display: none !important;
//       }
//     \`;
//     document.head.appendChild(style);
//     styleInjected = true;
//     console.log("🎨 Nuclear CSS injected");
//   }

//   // 🚀 Intercept DOM mutations at the highest level
//   function hijackAppendChild() {
//     const originalAppendChild = Node.prototype.appendChild;
//     const originalInsertBefore = Node.prototype.insertBefore;

//     Node.prototype.appendChild = function(child) {
//       if (child && child.nodeType === 1) {
//         const tagName = child.tagName?.toLowerCase();
//         const className = child.className?.toLowerCase();
//         const id = child.id?.toLowerCase();

//         // Check if this is a footer
//         if (tagName === 'footer' ||
//             (className && className.includes('footer')) ||
//             (id && id.includes('footer'))) {
//           console.log("🛑 Blocked footer from being added:", tagName, className);
//           return child; // Return without appending
//         }
//       }
//       return originalAppendChild.call(this, child);
//     };

//     Node.prototype.insertBefore = function(child, ref) {
//       if (child && child.nodeType === 1) {
//         const tagName = child.tagName?.toLowerCase();
//         const className = child.className?.toLowerCase();
//         const id = child.id?.toLowerCase();

//         if (tagName === 'footer' ||
//             (className && className.includes('footer')) ||
//             (id && id.includes('footer'))) {
//           console.log("🛑 Blocked footer from being inserted");
//           return child;
//         }
//       }
//       return originalInsertBefore.call(this, child, ref);
//     };

//     console.log("🔒 DOM methods hijacked");
//   }

//   // 🚀 Run everything immediately
//   function init() {
//     injectNuclearCSS();
//     nuclearRemove();
//     hijackAppendChild();

//     // Run multiple times with increasing delays
//     const delays = [0, 10, 50, 100, 200, 500, 1000, 2000, 3000, 5000];
//     delays.forEach(delay => {
//       setTimeout(() => {
//         nuclearRemove();
//       }, delay);
//     });

//     // Continuous monitoring
//     let lastHeight = 0;
//     setInterval(() => {
//       nuclearRemove();

//       // Check if page height changed (new content loaded)
//       const currentHeight = document.body.scrollHeight;
//       if (Math.abs(currentHeight - lastHeight) > 100) {
//         console.log("📏 Page height changed, checking for footers");
//         setTimeout(() => nuclearRemove(), 50);
//         lastHeight = currentHeight;
//       }
//     }, 300);

//     // Monitor scroll and re-check
//     let scrollTimeout;
//     window.addEventListener('scroll', () => {
//       clearTimeout(scrollTimeout);
//       scrollTimeout = setTimeout(() => nuclearRemove(), 50);
//     }, { passive: true });

//     // Monitor for new content via MutationObserver
//     const observer = new MutationObserver((mutations) => {
//       let needsCheck = false;
//       for (const mutation of mutations) {
//         if (mutation.addedNodes.length > 0) {
//           needsCheck = true;
//           break;
//         }
//       }
//       if (needsCheck) {
//         setTimeout(() => nuclearRemove(), 0);
//         setTimeout(() => nuclearRemove(), 50);
//       }
//     });

//     if (document.body) {
//       observer.observe(document.body, {
//         childList: true,
//         subtree: true,
//         attributes: true
//       });
//     } else {
//       document.addEventListener('DOMContentLoaded', () => {
//         observer.observe(document.body, {
//           childList: true,
//           subtree: true,
//           attributes: true
//         });
//       });
//     }

//     console.log("✅ Footer killer fully armed");
//   }

//   // Start immediately
//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', init);
//   } else {
//     init();
//   }

//   // Also try to run before content loads
//   if (document.head) {
//     injectNuclearCSS();
//   }

// })();
// true;
// `;
// export const HIDE_FOOTER_SCRIPT = `
//   (function() {

//     // STEP 1: Instantly hide via CSS (no flicker)
//     const style = document.createElement('style');
//     style.innerHTML = \`
//       footer,
//       .footer,
//       #footer,
//       .shopify-section-footer,
//       [id*="footer"],
//       [class*="footer"] {
//         opacity: 0 !important;
//         pointer-events: none !important;
//         position: absolute !important;
//         bottom: -9999px !important;
//       }
//     \`;
//     document.documentElement.appendChild(style);

//     // STEP 2: Remove ASAP when available
//     function removeFooter() {
//       const selectors = [
//         'footer',
//         '.footer',
//         '#footer',
//         '.shopify-section-footer',
//         '[id*="footer"]',
//         '[class*="footer"]'
//       ];

//       selectors.forEach(selector => {
//         document.querySelectorAll(selector).forEach(el => el.remove());
//       });
//     }

//     // Run ASAP
//     removeFooter();

//     // Run on DOM ready
//     document.addEventListener("DOMContentLoaded", removeFooter);

//     // Observe (for Shopify dynamic sections)
//     const observer = new MutationObserver(removeFooter);
//     observer.observe(document.documentElement, {
//       childList: true,
//       subtree: true
//     });

//   })();
//   true;
// `;
