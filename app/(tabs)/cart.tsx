import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { CART_NAVIGATION_LOCK_SCRIPT } from "@/utils/cartChekout";
import { cartState } from "@/utils/cartStore";

import { useWebViewTabBehavior } from "@/hooks/useWebViewTabBehavior";
import { useRef } from "react";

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

          // ✅ Update global cart version
          cartState.version = (cartState.version || 0) + 1;
          console.log("🛒 version =", cartState.version);
          // onCartUpdate={() => {
          //   console.log("🛒 Cart updated (CartScreen)");

          //   // ✅ Global flag
          //   cartState.version = (cartState.version || 0) + 1;

          //   console.log("🛒 version =", cartState.version); // ✅ Immediate smart refresh
          // webViewRef.current?.injectJavaScript(`
          //   (function () {
          //     console.log("🛒 Cart smart refresh (onCartUpdate)");

          //     if (window.location.pathname === "/cart") {
          //       window.location.reload();
          //     } else {
          //       window.location.href = "/cart";
          //     }
          //   })();
          //   true;
          // `);
        }}
      />
    </SafeAreaView>
  );
}
// import { SafeAreaView } from "react-native-safe-area-context";

// import CustomWebView from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";
// import { CART_NAVIGATION_LOCK_SCRIPT } from "@/utils/cartChekout";
// import { useFocusEffect, useNavigation } from "@react-navigation/native";
// import { useCallback, useEffect, useRef } from "react";

// export default function CartScreen() {
//   const webViewRef = useRef<any>(null);
//   const navigation = useNavigation();

//   useEffect(() => {
//     const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
//       if (navigation.isFocused()) {
//         console.log("🏠 Tab clicked again");

//         webViewRef.current?.injectJavaScript(`
//           (function () {
//             if (window.location.pathname !== "/cart") {
//               window.location.href = "/cart";
//             } else {
//               window.scrollTo(0,0);
//             }
//           })();
//         `);
//       }
//     });

//     return unsubscribe;
//   }, [navigation]);

//   // useFocusEffect(
//   //   useCallback(() => {
//   //     if (webViewRef.current) {
//   //       webViewRef.current.injectJavaScript(GO_TO_HOME);
//   //     }
//   //   }, []),
//   // );
//   useFocusEffect(
//     useCallback(() => {
//       if (webViewRef.current) {
//         webViewRef.current.injectJavaScript(`
//           (function () {
//             console.log("🛒 Smart cart refresh");

//             if (window.location.pathname === "/cart") {
//               // ✅ Reload only if already on cart
//               window.location.reload();
//             } else {
//               // ✅ Go to cart normally
//               window.location.href = "/cart";
//             }
//           })();
//         `);
//       }
//     }, []),
//   );
//   return (
//     <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
//       <CustomWebView
//         ref={webViewRef} // ✅ REQUIRED
//         uri={SHOP_URLS.cart}
//         injectedJS={`
//           ${CART_NAVIGATION_LOCK_SCRIPT}

//           (function() {
//             console.log("🛒 Cart script loaded");

//             function isCheckout() {
//               const url = window.location.href.toLowerCase();
//               return url.includes('checkout') || url.includes('checkouts');
//             }

//             // ✅ Only handle BACK, not entry
//             window.addEventListener('popstate', function() {
//               if (isCheckout()) {
//                 console.log("🔙 Back from checkout → cart");
//                 window.location.href = '/cart';
//               }
//             });

//             // ✅ Optional: handle Android back via history stack
//             const originalPush = history.pushState;
//             history.pushState = function() {
//               originalPush.apply(this, arguments);
//             };

//           })();
//         `}
//       />
//     </SafeAreaView>
//   );
// }
