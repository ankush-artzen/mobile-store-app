// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function ProductsScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <WebView
//         source={{ uri: SHOP_URLS.search }}
//         javaScriptEnabled={true}
//         domStorageEnabled={true}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";

const AUTO_FOCUS_SEARCH = `
(function() {
  console.log('🔥 Auto-focus script injected');

  function focusSearch() {
    const selectors = [
      'input[type="search"]',
      'input[name="q"]',
      'input[name="query"]',
      '.predictive-search-input',
      'form[role="search"] input',
      'input[placeholder*="Search"]'
    ];

    let input = null;

    for (const selector of selectors) {
      input = document.querySelector(selector);
      if (input) {
        console.log('✅ Found input:', selector);
        break;
      }
    }

    if (!input) {
      console.log('❌ No search input found');
      return;
    }

    try {
      // 👇 VERY IMPORTANT: scroll first
      input.scrollIntoView({ behavior: "smooth", block: "center" });

      setTimeout(() => {
        // Focus
        input.focus();

        // Set cursor (important for some themes)
        input.setSelectionRange?.(input.value.length, input.value.length);

        // 👇 Simulate real user interaction
        const touchStart = new Event("touchstart", { bubbles: true });
        const touchEnd = new Event("touchend", { bubbles: true });

        input.dispatchEvent(touchStart);
        input.dispatchEvent(touchEnd);

        input.click();

        // Extra fallback
        input.dispatchEvent(new Event("focus", { bubbles: true }));

        console.log("🚀 Focus + touch triggered");
      }, 400);

    } catch (e) {
      console.log("⚠️ Focus error:", e);
    }
  }

  // Initial trigger
  setTimeout(focusSearch, 1200);

  // Retry strategy (important for Shopify dynamic load)
  [2000, 3000, 5000].forEach(delay => {
    setTimeout(focusSearch, delay);
  });

  // Observe DOM changes
  const observer = new MutationObserver(() => {
    const input = document.querySelector('input[type="search"], input[name="q"]');
    if (input && document.activeElement !== input) {
      focusSearch();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  setTimeout(() => observer.disconnect(), 10000);

})();
`;

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <CustomWebView uri={SHOP_URLS.search} injectedJS={AUTO_FOCUS_SEARCH} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
