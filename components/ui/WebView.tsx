import NoInternet from "@/components/ui/noInternet";
import { HIDE_FOOTER_SCRIPT } from "@/utils/webViewScripts";
import NetInfo from "@react-native-community/netinfo";
import { useFocusEffect } from "@react-navigation/native";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useRef, useState } from "react";
import {
  BackHandler,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
export default function CustomWebView({
  uri,
  injectedJS,
}: {
  uri: string;
  injectedJS?: string;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const webViewRef = useRef<WebView>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const [loading, setLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);

  //   // 🔙 Handle Android back button
  useFocusEffect(() => {
    const onBackPress = () => {
      if (canGoBack) {
        webViewRef.current?.goBack();
        return true;
      } else {
        webViewRef.current?.reload(); // ✅ refresh instead of exit
        return true;
      }
    };

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress,
    );

    return () => subscription.remove();
  });

  // useEffect(() => {
  //   SplashScreen.preventAutoHideAsync();
  // }, []);
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(!!state.isConnected);
    });

    return () => unsubscribe();
  }, []);
  const hasHiddenSplash = useRef(false);

  const handleRetry = async () => {
    setRetrying(true);

    const state = await NetInfo.fetch();
    const connected = !!state.isConnected;

    setIsConnected(connected);
    setRetrying(false);

    if (connected) {
      setHasError(false);
      webViewRef.current?.reload();
    }
  };

  const onRefresh = () => {
    if (isAtTop) {
      setLoading(true);
      webViewRef.current?.reload();
    }
  };

  const getScrollPositionScript = `
    (function() {
      let lastScrollTop = 0;

      function checkScrollPosition() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const isAtTop = scrollTop <= 10; // Small threshold for better UX

        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'scroll',
          isAtTop: isAtTop
        }));

        lastScrollTop = scrollTop;
      }

      // Check on scroll
      window.addEventListener('scroll', checkScrollPosition);

      // Check immediately
      checkScrollPosition();

      // Also check on load
      window.addEventListener('load', checkScrollPosition);
    })();
  `;

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === "scroll") {
        setIsAtTop(data.isAtTop);
      }
    } catch (error) {
      console.error("Error parsing message:", error);
    }
  };

  if (hasError) {
    return <NoInternet onRetry={handleRetry} isRetrying={retrying} />;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={onRefresh}
            enabled={isAtTop}
          />
        }
        scrollEnabled={false}
      >
        <WebView
          ref={webViewRef}
          source={{ uri }}
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          sharedCookiesEnabled={true}
          thirdPartyCookiesEnabled={true}
          cacheEnabled={true}
          onMessage={handleMessage}
          injectedJavaScript={getScrollPositionScript}
          injectedJavaScriptBeforeContentLoaded={HIDE_FOOTER_SCRIPT}
          onLoadStart={() => {
            setLoading(true);
            setHasError(false);
          }}
          onLoadEnd={async () => {
            setLoading(false);

            if (!hasHiddenSplash.current) {
              hasHiddenSplash.current = true;
              await SplashScreen.hideAsync(); // ✅ correct
            }
          }}
          onError={async () => {
            setHasError(true);

            // ✅ prevent splash getting stuck if error
            if (!hasHiddenSplash.current) {
              hasHiddenSplash.current = true;
              await SplashScreen.hideAsync();
            }
          }}
        />
        {/* <WebView
          ref={webViewRef}
          source={{ uri }}
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          sharedCookiesEnabled={true}
          thirdPartyCookiesEnabled={true}
          cacheEnabled={true}
          onMessage={handleMessage}
          injectedJavaScript={getScrollPositionScript}
          injectedJavaScriptBeforeContentLoaded={HIDE_FOOTER_SCRIPT}
          onLoadStart={() => {
            setLoading(true);
            setHasError(false);
          }}
          onLoadEnd={async () => {
            setLoading(false);

            if (!hasHiddenSplash.current) {
              hasHiddenSplash.current = true;
              await SplashScreen.hideAsync(); // ✅ hides splash when site loads
            }
          }}
          onError={() => setHasError(true)}
        /> */}
        {/* <WebView
          ref={webViewRef}
          source={{ uri }}
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          onLoadStart={() => {
            setLoading(true);
            setHasError(false);
          }}
          onLoadEnd={() => setLoading(false)}
          onError={() => setHasError(true)}
          onHttpError={({ nativeEvent }) => {
            if (nativeEvent.statusCode >= 400) {
              setHasError(true);
            }
          }}
          injectedJavaScriptBeforeContentLoaded={HIDE_FOOTER_SCRIPT}
          injectedJavaScript={getScrollPositionScript}
          onMessage={handleMessage}
          keyboardDisplayRequiresUserAction={false}
        /> */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
    height: "100%",
  },
});
