import NoInternet from "@/components/ui/noInternet";
import { HIDE_FOOTER_SCRIPT } from "@/utils/webViewScripts";
import NetInfo from "@react-native-community/netinfo";
import { useFocusEffect } from "@react-navigation/native";
import * as SplashScreen from "expo-splash-screen";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  BackHandler,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
type CustomWebViewProps = {
  uri: string;
  injectedJS?: string;
  onCartUpdate?: () => void; // ✅ NEW
};

export type WebViewHandle = {
  injectJavaScript: (script: string) => void;
  reload: () => void;
};

const CustomWebView = forwardRef<WebViewHandle, CustomWebViewProps>(
  ({ uri, injectedJS, onCartUpdate }, ref) => {
    const webViewRef = useRef<WebView>(null);

    useImperativeHandle(ref, () => ({
      injectJavaScript: (script: string) => {
        webViewRef.current?.injectJavaScript(script);
      },
      reload: () => {
        webViewRef.current?.reload();
      },
    }));

    const [showLoader, setShowLoader] = useState(true);
    const [retrying, setRetrying] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [canGoBack, setCanGoBack] = useState(false);
    const [isAtTop, setIsAtTop] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => setShowLoader(false), 2500);
      return () => clearTimeout(timer);
    }, []);

    useFocusEffect(() => {
      const onBackPress = () => {
        if (webViewRef.current && canGoBack) {
          webViewRef.current.goBack();
          return true;
        }
        return false;
      };

      const sub = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress,
      );
      return () => sub.remove();
    });

    const hasHiddenSplash = useRef(false);

    const handleRetry = async () => {
      setRetrying(true);
      const state = await NetInfo.fetch();
      setRetrying(false);

      if (state.isConnected) {
        setHasError(false);
        webViewRef.current?.reload();
      }
    };
    const CART_SCRIPT = `
(function () {
  console.log("🛒 NETWORK INTERCEPTOR ACTIVE");

  function notify() {
    try {
      if (!window.ReactNativeWebView || !window.ReactNativeWebView.postMessage) {
        return;
      }
      console.log("🛒 CART UPDATED DETECTED");
      window.ReactNativeWebView.postMessage(
        JSON.stringify({ type: "cart_updated" })
      );
    } catch (e) {
      console.log("cart notify error", e);
    }
  }

  function isCartUrl(url) {
    if (typeof url !== "string") return false;
    const u = url.toLowerCase();
    // cover Shopify patterns like /cart/add, /cart/add.js, /cart/change, /cart/update
    return (
      u.includes("/cart/add") ||
      u.includes("/cart/add.js") ||
      u.includes("/cart/change") ||
      u.includes("/cart/update")
    );
  }

  // ✅ FETCH
  const originalFetch = window.fetch;
  window.fetch = async function (...args) {
    const res = await originalFetch.apply(this, args);

    try {
      const url = args[0];
      if (isCartUrl(url)) {
        notify();
      }
    } catch (e) {}

    return res;
  };

  // ✅ XHR (MOST IMPORTANT)
  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url) {
    this._url = url;
    return origOpen.apply(this, arguments);
  };

  XMLHttpRequest.prototype.send = function () {
    this.addEventListener("load", function () {
      try {
        if (this._url && isCartUrl(this._url)) {
          notify();
        }
      } catch (e) {}
    });

    return origSend.apply(this, arguments);
  };
})();
true;
`;
    // ✅ SCROLL SCRIPT
    const SCROLL_SCRIPT = `
(function() {
  function checkScrollPosition() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const isAtTop = scrollTop <= 10;

    window.ReactNativeWebView.postMessage(JSON.stringify({
      type: 'scroll',
      isAtTop: isAtTop
    }));
  }

  window.addEventListener('scroll', checkScrollPosition);
  window.addEventListener('load', checkScrollPosition);
  checkScrollPosition();
})();
true;
`;

    const injectedBefore = useMemo(
      () => `
        ${HIDE_FOOTER_SCRIPT}
        ${SCROLL_SCRIPT}
        ${CART_SCRIPT}
        ${injectedJS || ""}
      `,
      [injectedJS],
    );

    const onRefresh = () => {
      if (isAtTop) {
        webViewRef.current?.reload();
      }
    };

    const handleMessage = (event: any) => {
      try {
        const data = JSON.parse(event.nativeEvent.data);

        if (data.type === "scroll") {
          setIsAtTop(data.isAtTop); // ✅ FIXED
        }

        if (data.type === "cart_updated") {
          console.log("✅ CART UPDATE RECEIVED");
          onCartUpdate?.();
        }
      } catch {}
    };
    if (hasError) {
      return <NoInternet onRetry={handleRetry} isRetrying={retrying} />;
    }

    return (
      <View style={styles.container}>
        {showLoader && (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#000" />
          </View>
        )}

        <ScrollView
          scrollEnabled={false}
          contentContainerStyle={{ flex: 1 }}
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={onRefresh}
              enabled={isAtTop}
              tintColor="transparent"
              colors={["transparent"]}
            />
          }
        >
          <WebView
            ref={webViewRef}
            source={{ uri }}
            style={styles.webview}
            scalesPageToFit={false}
            setBuiltInZoomControls={false}
            setDisplayZoomControls={false}
            javaScriptEnabled
            domStorageEnabled
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
            cacheEnabled
            onMessage={handleMessage}
            keyboardDisplayRequiresUserAction={false}
            onNavigationStateChange={(navState) =>
              setCanGoBack(navState.canGoBack)
            }
            injectedJavaScriptBeforeContentLoaded={injectedBefore}
            onLoadStart={() => setHasError(false)}
            // onLoadEnd={async () => {
            //   if (!hasHiddenSplash.current) {
            //     hasHiddenSplash.current = true;
            //     await SplashScreen.hideAsync();
            //   }
            // }}
            // onLoadEnd={() => {
            //   webViewRef.current?.injectJavaScript(CART_SCRIPT);
            // }}
            onLoadEnd={() => {
              console.log("🔥 Injecting script again");

              webViewRef.current?.injectJavaScript(`
                ${CART_SCRIPT}
              `);
            }}
            onError={async () => {
              setHasError(true);
              if (!hasHiddenSplash.current) {
                hasHiddenSplash.current = true;
                await SplashScreen.hideAsync();
              }
            }}
          />
        </ScrollView>
      </View>
    );
  },
);

CustomWebView.displayName = "CustomWebView";
export default CustomWebView;

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
  loaderContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    zIndex: 10,
  },
});
