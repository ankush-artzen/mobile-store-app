import { cartState } from "@/utils/cartStore";
import { useNavigation } from "@react-navigation/native";
import { useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useWebViewTabBehavior } from "@/hooks/useWebViewTabBehavior";

export default function ProductsScreen() {
  const webViewRef = useRef<any>(null);
  const navigation = useNavigation();

  useWebViewTabBehavior({
    webViewRef,
    path: "/collections/all",
    name: "Products",
  });

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      <CustomWebView
        ref={webViewRef}
        uri={SHOP_URLS.products}
        onCartUpdate={() => {
          console.log("🛒 Cart updated");

          // ✅ Update global cart version
          cartState.version = (cartState.version || 0) + 1;
          console.log("🛒 version =", cartState.version);
          // webViewRef.current?.injectJavaScript(`
          //   (function () {
          //     console.log("🛍️ Products smart refresh (onCartUpdate)");

          //     if (window.location.pathname === "/collections/all") {
          //       window.location.reload();
          //     } else {
          //       window.location.href = "/collections/all";
          //     }
          //   })();
          //   true;
          // `);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

// import { useCallback, useEffect, useRef } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import CustomWebView from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";
// import { useFocusEffect, useNavigation } from "@react-navigation/native";

// export default function ProductsScreen() {
//   const webViewRef = useRef<any>(null);
//   const navigation = useNavigation();

//   useEffect(() => {
//     const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
//       if (navigation.isFocused()) {
//         console.log("🏠 Tab clicked again");

//         webViewRef.current?.injectJavaScript(`
//           (function () {
//             try {
//               const path = window.location.pathname;

//               if (path !== "/collections/all") {
//                 window.location.replace("/collections/all");
//               } else {
//                 window.scrollTo({ top: 0, behavior: "smooth" });
//               }
//             } catch (e) {
//               console.log("Tab error:", e);
//             }
//           })();
//           true;
//         `);
//       }
//     });

//     return unsubscribe;
//   }, [navigation]);
//   useFocusEffect(
//     useCallback(() => {
//       if (webViewRef.current) {
//         webViewRef.current.injectJavaScript(`
//           (function () {
//             console.log("🛒 Smart cart refresh");

//             if (window.location.pathname === "/collections/all") {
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
//   //   return unsubscribe;
//   // }, [navigation]);

//   useFocusEffect(
//     useCallback(() => {
//       if (webViewRef.current) {
//         webViewRef.current.injectJavaScript(`
//           (function () {
//             console.log("🛍️ Products focus");

//             if (window.location.pathname !== "/collections/all") {
//               window.location.href = "/collections/all";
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
//         uri={SHOP_URLS.products}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
// });
// import { useNavigation } from "@react-navigation/native";
// import { useEffect, useRef } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import CustomWebView from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";
// export default function ProductsScreen() {
//   const webViewRef = useRef<any>(null);
//   const navigation = useNavigation();

//   // ✅ Handle tab click (ONLY THIS NEEDED)
//   useEffect(() => {
//     const unsubscribe = navigation.addListener("tabPress" as any, () => {
//       if (navigation.isFocused()) {
//         console.log("🛍️ Products tab clicked");

//         webViewRef.current?.injectJavaScript(`
//           (function () {
//             try {
//               const path = window.location.pathname;

//               if (path !== "/collections/all") {
//                 // 👉 Navigate to products page
//                 window.location.href = "/collections/all";
//               } else {
//                 // 👉 Already there → scroll to top
//                 window.scrollTo({ top: 0, behavior: "smooth" });
//               }
//             } catch (e) {
//               console.log("Products tab error:", e);
//             }
//           })();
//           true;
//         `);
//       }
//     });

//     return unsubscribe;
//   }, [navigation]);

//   return (
//     <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
//       <CustomWebView ref={webViewRef} uri={SHOP_URLS.products} />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
// });
