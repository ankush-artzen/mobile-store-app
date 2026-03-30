// // import NetInfo from "@react-native-community/netinfo";
// // import { useEffect, useRef, useState } from "react";
// // import { StyleSheet } from "react-native";
// // import { SafeAreaView } from "react-native-safe-area-context";
// // import { WebView } from "react-native-webview";

// // import NoInternet from "@/components/ui/noInternet";
// // import { SHOP_URLS } from "@/constants/shopUrls";

// // export default function AccountScreen() {
// //   const webViewRef = useRef<WebView>(null);

// //   const [isConnected, setIsConnected] = useState(true);
// //   const [webError, setWebError] = useState(false);

// //   useEffect(() => {
// //     const unsubscribe = NetInfo.addEventListener((state) => {
// //       setIsConnected(state.isConnected ?? false);
// //     });
// //     return () => unsubscribe();
// //   }, []);

// //   const handleRetry = () => {
// //     setWebError(false);
// //     webViewRef.current?.reload();
// //   };

// //   // 🔥 BLOCK everything except account/login
// //   const handleShouldStart = (request: any) => {
// //     const url = request.url;

// //     const isHome = url === SHOP_URLS.home || url === `${SHOP_URLS.home}/`;

// //     const isAccountFlow = url.includes("/account");

// //     // ❌ Block homepage or anything outside account flow
// //     if (!isAccountFlow || isHome) {
// //       webViewRef.current?.stopLoading();

// //       webViewRef.current?.injectJavaScript(`
// //         window.location.href = "${SHOP_URLS.accountAuthLogin}";
// //         true;
// //       `);

// //       return false;
// //     }

// //     return true;
// //   };

// //   if (!isConnected || webError) {
// //     return <NoInternet onRetry={handleRetry} />;
// //   }

// //   return (
// //     <SafeAreaView style={styles.container}>
// //       <WebView
// //         ref={webViewRef}
// //         // 🔥 Always start with login
// //         source={{ uri: SHOP_URLS.accountAuthLogin }}
// //         javaScriptEnabled
// //         domStorageEnabled
// //         sharedCookiesEnabled={true}
// //         thirdPartyCookiesEnabled={true}
// //         // 🔥 Main logic
// //         onShouldStartLoadWithRequest={handleShouldStart}
// //         onError={() => setWebError(true)}
// //         onHttpError={() => setWebError(true)}
// //         startInLoadingState={true}
// //       />
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },
// // });
// import NetInfo from "@react-native-community/netinfo";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import NoInternet from "@/components/ui/noInternet";
// import CustomWebView from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";
// import { useFocusEffect } from "@react-navigation/native";

// export default function AccountScreen() {
//   const webViewRef = useRef<any>(null);
//   const GO_TO_HOME = `
//     (function () {
//       try {
//         if (window.location.pathname !== "/cart") {
//           console.log("🏠 Redirecting to Home");

//           window.location.replace("/cart"); // ✅ no history, uses cache
//         }
//       } catch (e) {
//         console.log("Error:", e);
//       }
//     })();
//   `;
//   useFocusEffect(
//     useCallback(() => {
//       if (webViewRef.current) {
//         webViewRef.current.injectJavaScript(GO_TO_HOME);
//       }
//     }, []),
//   );

//   const [isConnected, setIsConnected] = useState(true);
//   const [webError, setWebError] = useState(false);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleRetry = () => {
//     setWebError(false);
//     webViewRef.current?.reload();
//   };

//   const handleShouldStart = (request: any) => {
//     const url = request.url;

//     const isHome = url === SHOP_URLS.home || url === `${SHOP_URLS.home}/`;
//     const isAccountFlow = url.includes("/account");

//     if (!isAccountFlow || isHome) {
//       webViewRef.current?.stopLoading();

//       webViewRef.current?.injectJavaScript(`
//         window.location.href = "${SHOP_URLS.login}";
//         true;
//       `);

//       return false;
//     }

//     return true;
//   };

//   if (!isConnected || webError) {
//     return <NoInternet onRetry={handleRetry} />;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Loader */}
//       {/* {loading && (
//         <View style={styles.loader}>
//           <ActivityIndicator size="small" color="#667eea" />
//         </View>
//       )} */}
//       <CustomWebView
//         ref={webViewRef} // ✅ REQUIRED
//         uri={SHOP_URLS.login}
//       />
//       {/* WebView */}
//       {/* <WebView
//         ref={webViewRef}
//         source={{ uri: SHOP_URLS.login }}
//         style={styles.webview}
//         cacheEnabled={true}
//         cacheMode="LOAD_DEFAULT" // Android
//         javaScriptEnabled

//         domStorageEnabled
//         sharedCookiesEnabled={true}
//         thirdPartyCookiesEnabled={true}
//         onShouldStartLoadWithRequest={handleShouldStart}
//         onError={() => setWebError(true)}
//         onHttpError={() => setWebError(true)}
//         onLoadStart={() => setLoading(true)}
//         onLoadEnd={() => setLoading(false)}
//       /> */}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f8f8f8" },

//   header: {
//     height: 60,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   // ✅ PERFECT CENTER FIX
//   title: {
//     position: "absolute",
//     left: 0,
//     right: 0,
//     textAlign: "center",
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#ffffff",
//   },

//   refreshButton: {
//     position: "absolute",
//     right: 15,
//     padding: 8,
//     borderRadius: 8,
//     backgroundColor: "rgba(255,255,255,0.2)",
//     width: 38,
//     height: 38,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   refreshIcon: {
//     fontSize: 18,
//     color: "#ffffff",
//   },

//   loader: {
//     position: "absolute",
//     top: 70,
//     left: 0,
//     right: 0,
//     alignItems: "center",
//     zIndex: 1,
//   },

//   webview: {
//     flex: 1,
//   },
// });
// import NetInfo from "@react-native-community/netinfo";
// import { useEffect, useRef, useState } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import NoInternet from "@/components/ui/noInternet";
// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function AccountScreen() {
//   const webViewRef = useRef<WebView>(null);

//   const [isConnected, setIsConnected] = useState(true);
//   const [webError, setWebError] = useState(false);

//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleRetry = () => {
//     setWebError(false);
//     webViewRef.current?.reload();
//   };

//   // 🔥 BLOCK everything except account/login
//   const handleShouldStart = (request: any) => {
//     const url = request.url;

//     const isHome = url === SHOP_URLS.home || url === `${SHOP_URLS.home}/`;

//     const isAccountFlow = url.includes("/account");

//     // ❌ Block homepage or anything outside account flow
//     if (!isAccountFlow || isHome) {
//       webViewRef.current?.stopLoading();

//       webViewRef.current?.injectJavaScript(`
//         window.location.href = "${SHOP_URLS.accountAuthLogin}";
//         true;
//       `);

//       return false;
//     }

//     return true;
//   };

//   if (!isConnected || webError) {
//     return <NoInternet onRetry={handleRetry} />;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <WebView
//         ref={webViewRef}
//         // 🔥 Always start with login
//         source={{ uri: SHOP_URLS.accountAuthLogin }}
//         javaScriptEnabled
//         domStorageEnabled
//         sharedCookiesEnabled={true}
//         thirdPartyCookiesEnabled={true}
//         // 🔥 Main logic
//         onShouldStartLoadWithRequest={handleShouldStart}
//         onError={() => setWebError(true)}
//         onHttpError={() => setWebError(true)}
//         startInLoadingState={true}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
// });
// import NetInfo from "@react-native-community/netinfo";
// import { useEffect, useRef, useState } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import NoInternet from "@/components/ui/noInternet";
// import { WebViewHandle } from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";
// import { WebView } from "react-native-webview";

// export default function AccountScreen() {
//   const webViewRef = useRef<WebViewHandle>(null);

//   const [isConnected, setIsConnected] = useState(true);
//   const [webError, setWebError] = useState(false);

//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleRetry = () => {
//     setWebError(false);
//     webViewRef.current?.reload();
//   };

//   // ✅ SAFE ACCOUNT GUARD (NO LOOP / NO BLANK)
//   const ACCOUNT_GUARD_SCRIPT = `
//     (function() {
//       let hasRedirected = false;

//       function checkAccount() {
//         const path = window.location.pathname.toLowerCase();

//         const isAllowed =
//           path.includes("/account") ||
//           path.includes("/login");

//         if (!isAllowed && !hasRedirected) {
//           hasRedirected = true;

//           console.log("🔒 Redirecting to login");

//           window.location.replace("/account/login");
//         }
//       }

//       // Run once
//       checkAccount();

//       // Handle SPA navigation
//       const pushState = history.pushState;
//       history.pushState = function() {
//         pushState.apply(this, arguments);
//         setTimeout(checkAccount, 200);
//       };

//       const replaceState = history.replaceState;
//       history.replaceState = function() {
//         replaceState.apply(this, arguments);
//         setTimeout(checkAccount, 200);
//       };

//       window.addEventListener("popstate", checkAccount);
//     })();
//   `;

//   if (!isConnected || webError) {
//     return <NoInternet onRetry={handleRetry} />;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* <CustomWebView
//         ref={webViewRef}
//         uri={SHOP_URLS.login} // 👉 start from login
//         // injectedJS={ACCOUNT_GUARD_SCRIPT}
//       /> */}
//       {/* <ScrollView
//         refreshControl={
//           <RefreshControl
//             refreshing={false}
//             onRefresh={() => {}}
//             enabled={true}
//           />
//         }
//       > */}
//       <WebView
//         source={{ uri: SHOP_URLS.login }}
//         javaScriptEnabled={true}
//         domStorageEnabled={true}
//       />
//       {/* </ScrollView> */}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
// });

// import NetInfo from "@react-native-community/netinfo";
// import { useEffect, useRef, useState } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import NoInternet from "@/components/ui/noInternet";
// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function AccountScreen() {
//   const webViewRef = useRef<WebView>(null);

//   const [isConnected, setIsConnected] = useState(true);
//   const [webError, setWebError] = useState(false);

//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleRetry = () => {
//     setWebError(false);
//     webViewRef.current?.reload();
//   };

//   if (!isConnected || webError) {
//     return <NoInternet onRetry={handleRetry} />;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <WebView
//         ref={webViewRef}
//         source={{ uri: SHOP_URLS.login }}
//         style={styles.webview}
//         originWhitelist={["*"]}
//         javaScriptEnabled
//         domStorageEnabled
//         sharedCookiesEnabled
//         thirdPartyCookiesEnabled
//         setSupportMultipleWindows={false}
//         cacheEnabled
//         onShouldStartLoadWithRequest={() => true}
//         onError={() => setWebError(true)}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   webview: { flex: 1 },
// });
import NoInternet from "@/components/ui/noInternet";
import { SHOP_URLS } from "@/constants/shopUrls";
import NetInfo from "@react-native-community/netinfo";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function AccountScreen() {
  const webViewRef = useRef<WebView>(null);

  const [isConnected, setIsConnected] = useState(true);
  const [webError, setWebError] = useState(false);
  const [loading, setLoading] = useState(true);
  const isFirstLoad = useRef(true);
  // 🌐 Network listener
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? false);
    });
    return () => unsubscribe();
  }, []);

  // 🔄 Auto reload fallback (fix blank screen)
  // useEffect(() => {
  //   const timeout = setTimeout(() => {
  //     if (loading) {
  //       webViewRef.current?.reload();
  //     }
  //   }, 4000);

  //   return () => clearTimeout(timeout);
  // }, [loading]);
  const reloadCount = useRef(0);

  useEffect(() => {
    if (!loading) return;

    if (reloadCount.current >= 1) return; // ✅ only reload once

    const timeout = setTimeout(() => {
      if (loading) {
        reloadCount.current += 1;
        console.log("🔄 Reloading WebView...");
        webViewRef.current?.reload();
      }
    }, 4000);

    return () => clearTimeout(timeout);
  }, [loading]);
  const handleRetry = () => {
    setWebError(false);
    setLoading(true);
    webViewRef.current?.reload();
  };
  if (!isConnected) {
    return <NoInternet onRetry={handleRetry} />;
  }
  // if (!isConnected || webError) {
  //   return <NoInternet onRetry={handleRetry} />;
  // }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      {/* 🔄 Loader */}
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" />
        </View>
      )}

      <WebView
        ref={webViewRef}
        source={{ uri: SHOP_URLS.login }}
        style={styles.webview}
        originWhitelist={["*"]}
        scalesPageToFit={false}
        setBuiltInZoomControls={false}
        setDisplayZoomControls={false}
        javaScriptEnabled
        domStorageEnabled
        // 🍪 Cookies fix (important for Shopify)
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        // 🚫 Prevent popup issues
        setSupportMultipleWindows={false}
        // ⚡ Stability fixes
        cacheEnabled={false}
        // incognito={true}
        // 🔥 Important (prevents Shopify blocking)
        // userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 Chrome/120 Safari/537.36"
        // 📡 Events
        onLoadStart={() => {
          if (isFirstLoad.current) {
            setLoading(true);
          }
        }}
        onLoadEnd={() => {
          if (isFirstLoad.current) {
            setLoading(false);
            isFirstLoad.current = false; // ✅ stop future loaders
          }
        }}
        onError={() => setWebError(true)}
        onHttpError={() => setWebError(true)}
        // ✅ Allow all navigation
        onShouldStartLoadWithRequest={(request) => {
          const url = request.url.toLowerCase();
          const isHome =
            url === SHOP_URLS.home ||
            url === SHOP_URLS.home + "/" ||
            url.endsWith("/home");
          if (isHome) {
            console.log("🚫 Blocked BEFORE load:", url);

            // Optional: redirect manually
            webViewRef.current?.injectJavaScript(`
              window.location.href = '/account';
              true;
            `);

            return false; // ❌ STOP navigation
          }

          return true;
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  webview: { flex: 1 },

  loader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff", // optional (prevents white flash feel)
    zIndex: 10,
  },
});
