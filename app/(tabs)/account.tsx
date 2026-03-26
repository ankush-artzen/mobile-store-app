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
import NetInfo from "@react-native-community/netinfo";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import NoInternet from "@/components/ui/noInternet";
import { SHOP_URLS } from "@/constants/shopUrls";

export default function AccountScreen() {
  const webViewRef = useRef<WebView>(null);

  const [isConnected, setIsConnected] = useState(true);
  const [webError, setWebError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? false);
    });
    return () => unsubscribe();
  }, []);

  const handleRetry = () => {
    setWebError(false);
    webViewRef.current?.reload();
  };

  const handleShouldStart = (request: any) => {
    const url = request.url;

    const isHome = url === SHOP_URLS.home || url === `${SHOP_URLS.home}/`;
    const isAccountFlow = url.includes("/account");

    if (!isAccountFlow || isHome) {
      webViewRef.current?.stopLoading();

      webViewRef.current?.injectJavaScript(`
        window.location.href = "${SHOP_URLS.login}";
        true;
      `);

      return false;
    }

    return true;
  };

  if (!isConnected || webError) {
    return <NoInternet onRetry={handleRetry} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Loader */}
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="small" color="#667eea" />
        </View>
      )}

      {/* WebView */}
      <WebView
        ref={webViewRef}
        source={{ uri: SHOP_URLS.login }}
        style={styles.webview}
        cacheEnabled={true}
        cacheMode="LOAD_DEFAULT" // Android
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
        onShouldStartLoadWithRequest={handleShouldStart}
        onError={() => setWebError(true)}
        onHttpError={() => setWebError(true)}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8" },

  header: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },

  // ✅ PERFECT CENTER FIX
  title: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#ffffff",
  },

  refreshButton: {
    position: "absolute",
    right: 15,
    padding: 8,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  refreshIcon: {
    fontSize: 18,
    color: "#ffffff",
  },

  loader: {
    position: "absolute",
    top: 70,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 1,
  },

  webview: {
    flex: 1,
  },
});
