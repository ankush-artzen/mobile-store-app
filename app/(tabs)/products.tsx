// import NetInfo from "@react-native-community/netinfo";
// import { useEffect, useRef, useState } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import NoInternet from "@/components/ui/noInternet";
// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function ProductsScreen() {
//   const webViewRef = useRef<WebView>(null);
//   const [isConnected, setIsConnected] = useState(true);
//   const [webError, setWebError] = useState(false);

//   // 🌐 Listen for internet changes
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });

//     return () => unsubscribe();
//   }, []);

//   // 🔁 Retry handler
//   const handleRetry = () => {
//     setWebError(false);

//     NetInfo.fetch().then((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });

//     webViewRef.current?.reload();
//   };

//   // ❌ Offline / Error UI
//   if (!isConnected || webError) {
//     return <NoInternet onRetry={handleRetry} />;
//   }

//   // 🌍 WebView UI
//   return (
//     <SafeAreaView style={styles.container}>
//       <WebView
//         ref={webViewRef}
//         source={{ uri: SHOP_URLS.products }}
//         javaScriptEnabled
//         domStorageEnabled
//         onError={() => setWebError(true)}
//         onHttpError={() => setWebError(true)}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });
import { useCallback, useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

export default function ProductsScreen() {
  // ✅ keep same instance (prevents remount)
  const webViewRef = useRef<any>(null);
  const navigation = useNavigation();
  // const GO_TO_HOME = `
  //   (function () {
  //     try {
  //       if (window.location.pathname !== "/collections/all") {
  //         console.log("🏠 Redirecting to Home");

  //         window.location.replace("/collections/all"); // ✅ no history, uses cache
  //       }
  //     } catch (e) {
  //       console.log("Error:", e);
  //     }
  //   })();
  // `;
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
  //     if (navigation.isFocused()) {
  //       console.log("🏠 Tab clicked again");

  //       webViewRef.current?.injectJavaScript(`
  //         (function () {
  //           if (window.location.pathname !== "/collections/all") {
  //             window.location.href = "/collections/all";
  //           } else {
  //             window.scrollTo(0,0);
  //           }
  //         })();
  //       `);
  //     }
  //   });
  useFocusEffect(
    useCallback(() => {
      if (webViewRef.current) {
        webViewRef.current.injectJavaScript(`
          (function () {
            console.log("🛒 Smart cart refresh");
  
            if (window.location.pathname === "/collections/all") {
              // ✅ Reload only if already on cart
              window.location.reload();
            } else {
              // ✅ Go to cart normally
              window.location.href = "/collections/all";
            }
          })();
        `);
      }
    }, []),
  );
  //   return unsubscribe;
  // }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      if (webViewRef.current) {
        webViewRef.current.injectJavaScript(`
          (function () {
            console.log("🛍️ Products focus");
  
            if (window.location.pathname !== "/collections/all") {
              window.location.href = "/collections/all";
            }
          })();
        `);
      }
    }, []),
  );
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      <CustomWebView
        ref={webViewRef} // ✅ REQUIRED
        uri={SHOP_URLS.products}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
