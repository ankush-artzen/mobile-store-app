import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useWebViewTabBehavior } from "@/hooks/useWebViewTabBehavior";
import { CART_NAVIGATION_LOCK_SCRIPT } from "@/utils/cartChekout";
import { cartState, onCartUpdatedFromWebView } from "@/utils/cartStore";
import { useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CartScreen() {
  const webViewRef = useRef<any>(null);

  useWebViewTabBehavior({
    webViewRef,
    path: "/cart",
    name: "Cart",
  });

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      <CustomWebView
        ref={webViewRef}
        uri={SHOP_URLS.cart}
        injectedJS={`
          ${CART_NAVIGATION_LOCK_SCRIPT}

          (function() {
            console.log("🛒 Cart script loaded");

            function isCheckout() {
              const url = window.location.href.toLowerCase();
              return url.includes('checkout') || url.includes('checkouts');
            }

            // 🔙 Handle back from checkout → cart
            window.addEventListener('popstate', function() {
              if (isCheckout()) {
                console.log("🔙 Back from checkout → cart");
                window.location.href = '/cart';
              }
            });

            // Optional: keep history safe
            const originalPush = history.pushState;
            history.pushState = function() {
              originalPush.apply(this, arguments);
            };

          })();
        `}
        onCartUpdate={() => {
          console.log("🛒 Cart updated");
          onCartUpdatedFromWebView("Cart");
          console.log("🛒 version =", cartState.version);
        }}
      />
    </SafeAreaView>
  );
}
