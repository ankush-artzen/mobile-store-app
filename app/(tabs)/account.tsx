import NoInternet from "@/components/ui/noInternet";
import { SHOP_URLS } from "@/constants/shopUrls";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function AccountScreen() {
  const webViewRef = useRef<WebView>(null);
  const navigation = useNavigation();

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
  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
      if (navigation.isFocused()) {
        console.log("🏠 Tab clicked again");

        webViewRef.current?.injectJavaScript(`
          (function () {
            if (window.location.pathname !== "/account/login") {
              window.location.href = "/account/login";
            } else {
              window.scrollTo(0,0);
            }
          })();
        `);
      }
    });

    return unsubscribe;
  }, [navigation]);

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
