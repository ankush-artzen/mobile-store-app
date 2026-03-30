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
};

export type WebViewHandle = {
  injectJavaScript: (script: string) => void;
  reload: () => void;
};

const CustomWebView = forwardRef<WebViewHandle, CustomWebViewProps>(
  ({ uri, injectedJS }, ref) => {
    const webViewRef = useRef<WebView>(null);

    useImperativeHandle(
      ref,
      () => ({
        injectJavaScript: (script: string) => {
          webViewRef.current?.injectJavaScript(script);
        },
        reload: () => {
          webViewRef.current?.reload();
        },
      }),
      [],
    );
    const [showLoader, setShowLoader] = useState(true);
    const [loading, setLoading] = useState(false);
    const [retrying, setRetrying] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [canGoBack, setCanGoBack] = useState(false);
    const [isAtTop, setIsAtTop] = useState(true);
    useEffect(() => {
      const timer = setTimeout(() => {
        setShowLoader(false);
      }, 2500);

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
      const connected = !!state.isConnected;

      setRetrying(false);

      if (connected) {
        setHasError(false);
        webViewRef.current?.reload();
      }
    };

    const DISABLE_ZOOM = `
(function() {
  let meta = document.querySelector('meta[name=viewport]');
  
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = "viewport";
    document.head.appendChild(meta);
  }

  meta.content = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no";
})();
true;
`;
    // ✅ scroll detection script
    const getScrollPositionScript = useMemo(
      () => `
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
    `,
      [],
    );

    const injectedBefore = useMemo(
      () => `
        ${HIDE_FOOTER_SCRIPT}
        ${getScrollPositionScript}
        ${DISABLE_ZOOM}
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
          setIsAtTop(data.isAtTop);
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
            scalesPageToFit={false}
            setBuiltInZoomControls={false}
            setDisplayZoomControls={false}
            source={{ uri }}
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
            cacheEnabled
            // cacheMode={
            //   Platform.OS === "android" ? "LOAD_CACHE_ELSE_NETWORK" : undefined
            // }
            onMessage={handleMessage}
            keyboardDisplayRequiresUserAction={false}
            onNavigationStateChange={(navState) =>
              setCanGoBack(navState.canGoBack)
            }
            injectedJavaScript={getScrollPositionScript}
            injectedJavaScriptBeforeContentLoaded={injectedBefore}
            onLoadStart={() => {
              setLoading(true);
              setHasError(false);
            }}
            onLoadEnd={async () => {
              setLoading(false);

              if (!hasHiddenSplash.current) {
                hasHiddenSplash.current = true;
                await SplashScreen.hideAsync();
              }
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
// import NoInternet from "@/components/ui/noInternet";
// import { HIDE_FOOTER_SCRIPT } from "@/utils/webViewScripts";
// import NetInfo from "@react-native-community/netinfo";
// import { useFocusEffect } from "@react-navigation/native";
// import * as SplashScreen from "expo-splash-screen";
// import React, { useMemo, useRef, useState } from "react";
// import {
//   BackHandler,
//   Platform,
//   RefreshControl,
//   ScrollView,
//   StyleSheet,
//   View,
// } from "react-native";
// import { WebView } from "react-native-webview";
// export default function CustomWebView({
//   uri,
//   injectedJS,
// }: {
//   uri: string;
//   injectedJS?: string;
// }) {
//   const webViewRef = useRef<WebView>(null);
//   const scrollViewRef = useRef<ScrollView>(null);

//   const [loading, setLoading] = useState(false);
//   const [retrying, setRetrying] = useState(false);
//   const [hasError, setHasError] = useState(false);
//   const [isAtTop, setIsAtTop] = useState(true);
//   const [canGoBack, setCanGoBack] = useState(false);

//   //   // 🔙 Handle Android back button
//   // useFocusEffect(() => {
//   //   const onBackPress = () => {
//   //     if (canGoBack) {
//   //       webViewRef.current?.goBack();
//   //       return true;
//   //     } else {
//   //       webViewRef.current?.reload(); // ✅ refresh instead of exit
//   //       return true;
//   //     }
//   //   };
//   useFocusEffect(() => {
//     const onBackPress = () => {
//       if (webViewRef.current && canGoBack) {
//         webViewRef.current.goBack();
//         return true; // ✅ handled
//       }

//       return false; // ✅ allow app to exit / go to previous screen
//     };

//     const subscription = BackHandler.addEventListener(
//       "hardwareBackPress",
//       onBackPress,
//     );

//     return () => subscription.remove();
//   });
//   //   const subscription = BackHandler.addEventListener(
//   //     "hardwareBackPress",
//   //     onBackPress,
//   //   );

//   //   return () => subscription.remove();
//   // });

//   // useEffect(() => {
//   //   SplashScreen.preventAutoHideAsync();
//   // }, []);
//   const hasHiddenSplash = useRef(false);

//   const handleRetry = async () => {
//     setRetrying(true);

//     const state = await NetInfo.fetch();
//     const connected = !!state.isConnected;

//     setRetrying(false);

//     if (connected) {
//       setHasError(false);
//       webViewRef.current?.reload();
//     }
//   };

//   const onRefresh = () => {
//     if (isAtTop) {
//       setLoading(true);
//       webViewRef.current?.reload();
//     }
//   };

//   const getScrollPositionScript = useMemo(
//     () => `
//     (function() {
//       let lastScrollTop = 0;

//       function checkScrollPosition() {
//         const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
//         const isAtTop = scrollTop <= 10; // Small threshold for better UX

//         window.ReactNativeWebView.postMessage(JSON.stringify({
//           type: 'scroll',
//           isAtTop: isAtTop
//         }));

//         lastScrollTop = scrollTop;
//       }

//       // Check on scroll
//       window.addEventListener('scroll', checkScrollPosition);

//       // Check immediately
//       checkScrollPosition();

//       // Also check on load
//       window.addEventListener('load', checkScrollPosition);
//     })();
//   `,
//     [],
//   );

//   const injectedJavaScriptBeforeContentLoaded = useMemo(
//     () => `
//             ${HIDE_FOOTER_SCRIPT}
//             ${injectedJS || ""}
//           `,
//     [injectedJS],
//   );

//   const handleMessage = (event: any) => {
//     try {
//       const data = JSON.parse(event.nativeEvent.data);
//       if (data.type === "scroll") {
//         setIsAtTop(data.isAtTop);
//       }
//     } catch (error) {
//       console.error("Error parsing message:", error);
//     }
//   };

//   if (hasError) {
//     return <NoInternet onRetry={handleRetry} isRetrying={retrying} />;
//   }

//   return (
//     <View style={styles.container}>
//       <ScrollView
//         ref={scrollViewRef}
//         contentContainerStyle={{ flex: 1 }}
//         // refreshControl={
//         //   <RefreshControl
//         //     refreshing={loading}
//         //     onRefresh={onRefresh}
//         //     enabled={isAtTop}

//         //   />
//         // }
//         refreshControl={
//           <RefreshControl
//             refreshing={loading}
//             tintColor="transparent"
//             enabled={isAtTop}
//           />
//         }
//         scrollEnabled={false}
//       >
//         <WebView
//           ref={webViewRef}
//           source={{ uri }}
//           style={styles.webview}
//           javaScriptEnabled
//           domStorageEnabled
//           sharedCookiesEnabled={true}
//           thirdPartyCookiesEnabled={true}
//           cacheEnabled={true}
//           onMessage={handleMessage}
//           keyboardDisplayRequiresUserAction={false}
//           onNavigationStateChange={(navState: { canGoBack: boolean }) => {
//             setCanGoBack(navState.canGoBack);
//           }}
//           injectedJavaScript={getScrollPositionScript}
//           injectedJavaScriptBeforeContentLoaded={
//             injectedJavaScriptBeforeContentLoaded
//           }
//           cacheMode={
//             Platform.OS === "android" ? "LOAD_CACHE_ELSE_NETWORK" : undefined
//           }
//           onLoadStart={() => {
//             setLoading(true);
//             setHasError(false);
//           }}
//           onLoadEnd={async () => {
//             setLoading(false);

//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync(); // ✅ correct
//             }
//           }}
//           onError={async () => {
//             setHasError(true);

//             // ✅ prevent splash getting stuck if error
//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync();
//             }
//           }}
//         />
//         {/* <WebView
//           ref={webViewRef}
//           source={{ uri }}
//           style={styles.webview}
//           javaScriptEnabled
//           domStorageEnabled
//           sharedCookiesEnabled={true}
//           thirdPartyCookiesEnabled={true}
//           cacheEnabled={true}
//           onMessage={handleMessage}
//           injectedJavaScript={getScrollPositionScript}
//           injectedJavaScriptBeforeContentLoaded={HIDE_FOOTER_SCRIPT}
//           onLoadStart={() => {
//             setLoading(true);
//             setHasError(false);
//           }}
//           onLoadEnd={async () => {
//             setLoading(false);

//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync(); // ✅ hides splash when site loads
//             }
//           }}
//           onError={() => setHasError(true)}
//         /> */}
//         {/* <WebView
//           ref={webViewRef}
//           source={{ uri }}
//           style={styles.webview}
//           javaScriptEnabled
//           domStorageEnabled
//           onLoadStart={() => {
//             setLoading(true);
//             setHasError(false);
//           }}
//           onLoadEnd={() => setLoading(false)}
//           onError={() => setHasError(true)}
//           onHttpError={({ nativeEvent }) => {
//             if (nativeEvent.statusCode >= 400) {
//               setHasError(true);
//             }
//           }}
//           injectedJavaScriptBeforeContentLoaded={HIDE_FOOTER_SCRIPT}
//           injectedJavaScript={getScrollPositionScript}
//           onMessage={handleMessage}
//           keyboardDisplayRequiresUserAction={false}
//         /> */}
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   webview: {
//     flex: 1,
//     height: "100%",
//   },
// });

// import NoInternet from "@/components/ui/noInternet";
// import { HIDE_FOOTER_SCRIPT } from "@/utils/webViewScripts";
// import NetInfo from "@react-native-community/netinfo";
// import { useFocusEffect } from "@react-navigation/native";
// import * as SplashScreen from "expo-splash-screen";
// import React, {
//   forwardRef,
//   useImperativeHandle,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { BackHandler, StyleSheet, View } from "react-native";
// import { WebView } from "react-native-webview";

// // ✅ Props
// type CustomWebViewProps = {
//   uri: string;
//   injectedJS?: string;
// };

// // ✅ Ref methods
// export type WebViewHandle = {
//   injectJavaScript: (script: string) => void;
//   reload: () => void;
// };

// const CustomWebView = forwardRef<WebViewHandle, CustomWebViewProps>(
//   ({ uri, injectedJS }, ref) => {
//     const webViewRef = useRef<WebView>(null);

//     // ✅ expose methods
//     useImperativeHandle(
//       ref,
//       () => ({
//         injectJavaScript: (script: string) => {
//           webViewRef.current?.injectJavaScript(script);
//         },
//         reload: () => {
//           webViewRef.current?.reload();
//         },
//       }),
//       [],
//     );

//     const [loading, setLoading] = useState(false);
//     const [retrying, setRetrying] = useState(false);
//     const [hasError, setHasError] = useState(false);
//     const [canGoBack, setCanGoBack] = useState(false);

//     // ✅ Android back handling
//     useFocusEffect(() => {
//       const onBackPress = () => {
//         if (webViewRef.current && canGoBack) {
//           webViewRef.current.goBack();
//           return true;
//         }
//         return false;
//       };

//       const sub = BackHandler.addEventListener(
//         "hardwareBackPress",
//         onBackPress,
//       );

//       return () => sub.remove();
//     });

//     const hasHiddenSplash = useRef(false);

//     const handleRetry = async () => {
//       setRetrying(true);

//       const state = await NetInfo.fetch();
//       const connected = !!state.isConnected;

//       setRetrying(false);

//       if (connected) {
//         setHasError(false);
//         webViewRef.current?.reload();
//       }
//     };

//     // ✅ scroll detection script
//     const getScrollPositionScript = useMemo(
//       () => `
//       (function() {
//         function checkScrollPosition() {
//           const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
//           const isAtTop = scrollTop <= 10;

//           window.ReactNativeWebView.postMessage(JSON.stringify({
//             type: 'scroll',
//             isAtTop: isAtTop
//           }));
//         }

//         window.addEventListener('scroll', checkScrollPosition);
//         window.addEventListener('load', checkScrollPosition);
//         checkScrollPosition();
//       })();
//     `,
//       [],
//     );

//     const injectedBefore = useMemo(
//       () => `
//         ${HIDE_FOOTER_SCRIPT}
//         ${injectedJS || ""}
//       `,
//       [injectedJS],
//     );

//     const handleMessage = (event: any) => {
//       try {
//         const data = JSON.parse(event.nativeEvent.data);
//         // (optional use)
//       } catch {}
//     };

//     if (hasError) {
//       return <NoInternet onRetry={handleRetry} isRetrying={retrying} />;
//     }

//     return (
//       <View style={styles.container}>
//         <WebView
//           ref={webViewRef}
//           source={{ uri }}
//           style={styles.webview}
//           javaScriptEnabled
//           domStorageEnabled
//           sharedCookiesEnabled
//           thirdPartyCookiesEnabled
//           cacheEnabled
//           // cacheMode={
//           //   Platform.OS === "android" ? "LOAD_CACHE_ELSE_NETWORK" : undefined
//           // }
//           onMessage={handleMessage}
//           keyboardDisplayRequiresUserAction={false}
//           onNavigationStateChange={(navState) =>
//             setCanGoBack(navState.canGoBack)
//           }
//           // ✅ FIXED HERE
//           injectedJavaScript={`
//     ${getScrollPositionScript}
//     ${HIDE_FOOTER_SCRIPT}
//     ${injectedJS || ""}
//   `}
//           onLoadStart={() => {
//             setLoading(true);
//             setHasError(false);
//           }}
//           onLoadEnd={async () => {
//             setLoading(false);

//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync();
//             }
//           }}
//           onError={async () => {
//             setHasError(true);

//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync();
//             }
//           }}
//         />
//         {/* <WebView
//           ref={webViewRef}
//           source={{ uri }}
//           style={styles.webview}
//           javaScriptEnabled
//           domStorageEnabled
//           sharedCookiesEnabled
//           thirdPartyCookiesEnabled
//           cacheEnabled
//           cacheMode={
//             Platform.OS === "android" ? "LOAD_CACHE_ELSE_NETWORK" : undefined
//           }
//           onMessage={handleMessage}
//           keyboardDisplayRequiresUserAction={false}
//           onNavigationStateChange={(navState) =>
//             setCanGoBack(navState.canGoBack)
//           }
//           injectedJavaScript={getScrollPositionScript}
//           injectedJavaScriptBeforeContentLoaded={injectedBefore}
//           onLoadStart={() => {
//             setLoading(true);
//             setHasError(false);
//           }}
//           onLoadEnd={async () => {
//             setLoading(false);

//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync();
//             }
//           }}
//           onError={async () => {
//             setHasError(true);

//             if (!hasHiddenSplash.current) {
//               hasHiddenSplash.current = true;
//               await SplashScreen.hideAsync();
//             }
//           }} */}
//         {/* /> */}
//       </View>
//     );
//   },
// );

// CustomWebView.displayName = "CustomWebView";

// export default CustomWebView;

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   webview: { flex: 1 },
// });
