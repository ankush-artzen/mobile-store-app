// import { Ionicons } from "@expo/vector-icons";
// import { useRef, useState } from "react";
// import { StyleSheet, TouchableOpacity, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function HomeScreen() {
//   const webViewRef = useRef<WebView>(null);
//   const [canGoBack, setCanGoBack] = useState(false);

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity
//           onPress={() => webViewRef.current?.goBack()}
//           disabled={!canGoBack}
//         >
//           <Ionicons
//             name="arrow-back"
//             size={24}
//             color={canGoBack ? "#000" : "#ccc"}
//           />
//         </TouchableOpacity>
//       </View>

//       <WebView
//         ref={webViewRef}
//         source={{ uri: SHOP_URLS.home }}
//         javaScriptEnabled={true}
//         domStorageEnabled={true}
//         onNavigationStateChange={(navState) => {
//           setCanGoBack(navState.canGoBack);
//         }}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   header: {
//     height: 50,
//     justifyContent: "center",
//     paddingHorizontal: 15,
//     backgroundColor: "#fff",
//   },
// });
// import NoInternet from "@/components/ui/noInternet";
// import { SHOP_URLS } from "@/constants/shopUrls";
// import NetInfo from "@react-native-community/netinfo";
// import { useFocusEffect } from "expo-router";
// import { useEffect, useRef, useState } from "react";
// import { BackHandler, StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// export default function HomeScreen() {
//   const webViewRef = useRef<WebView>(null);
//   const [canGoBack, setCanGoBack] = useState(false);
//   const [isConnected, setIsConnected] = useState(true);

//   // 🌐 Check internet connection
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener((state) => {
//       setIsConnected(state.isConnected ?? false);
//     });

//     return () => unsubscribe();
//   }, []);

//   // 🔙 Handle Android back button
//   useFocusEffect(() => {
//     const onBackPress = () => {
//       if (canGoBack) {
//         webViewRef.current?.goBack();
//         return true;
//       }
//       return false;
//     };

//     const subscription = BackHandler.addEventListener(
//       "hardwareBackPress",
//       onBackPress,
//     );

//     return () => subscription.remove();
//   });

//   // ❌ Offline UI
//   if (!isConnected) {
//     return (
//       <NoInternet
//         onRetry={() => {
//           NetInfo.fetch().then((state) => {
//             setIsConnected(state.isConnected ?? false);
//           });
//         }}
//       />
//     );
//   }

//   // 🌍 WebView UI
//   return (
//     <SafeAreaView style={styles.container}>
//       <WebView
//         ref={webViewRef}
//         source={{ uri: SHOP_URLS.home }}
//         javaScriptEnabled
//         domStorageEnabled
//         onNavigationStateChange={(navState) => {
//           setCanGoBack(navState.canGoBack);
//         }}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   text: {
//     fontSize: 18,
//     marginBottom: 10,
//   },
// });
// import { useFocusEffect } from "@react-navigation/native";
// import { useCallback, useState } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import CustomWebView from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function HomeScreen() {
//   const [webViewKey, setWebViewKey] = useState(0);

//   useFocusEffect(
//     useCallback(() => {
//       // Remount Home WebView whenever Home tab is focused.
//       setWebViewKey((prev) => prev + 1);
//     }, []),
//   );

//   // 🔥 Injected script
//   const AUTO_OPEN_KEYBOARD = `
//   (function () {

//     function focusInput() {
//       const input = document.querySelector('.live-search input');

//       if (input) {
//         input.focus();

//         setTimeout(() => {
//           input.click();
//           input.focus();
//         }, 100);

//         console.log("✅ Input focused");
//       }
//     }

//     // 🔥 Intercept search button click (THIS IS THE KEY FIX)
//     document.addEventListener("click", function (e) {
//       const btn = e.target.closest(".live-search-button");

//       if (btn) {
//         console.log("🔍 Search button clicked");

//         setTimeout(() => {
//           focusInput();
//         }, 300); // wait for DOM render
//       }
//     });

//   })();
//   `;
//   return (
//     <SafeAreaView style={styles.container}>
//       <CustomWebView
//         key={webViewKey}
//         uri={SHOP_URLS.home}
//         injectedJS={AUTO_OPEN_KEYBOARD} // ✅ FIXED HERE
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
// });
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";

export default function HomeScreen() {
  const webViewRef = useRef<any>(null);
  const navigation = useNavigation();

  // ✅ When coming from another tab
  // useFocusEffect(
  //   useCallback(() => {
  //     webViewRef.current?.injectJavaScript(`
  //       (function () {
  //         if (window.location.pathname !== "/") {
  //           window.location.href = "/";
  //         }
  //       })();
  //     `);
  //   }, []),
  // );
  // useFocusEffect(
  //   useCallback(() => {
  //     webViewRef.current?.injectJavaScript(`
  //       (function () {
  //         console.log("🏠 Home focus");

  //         if (window.location.pathname !== "/") {
  //           window.location.href = "/";
  //         }
  //         // ❌ no reload here (keep fast)
  //       })();
  //     `);
  //   }, []),

  // );

  useFocusEffect(
    useCallback(() => {
      webViewRef.current?.injectJavaScript(`
        (function () {
          console.log("🏠 Home smart refresh");
  
          if (window.location.pathname === "/") {
            // 🔥 FAST reload (no flicker feel)
            window.location.replace(window.location.href);
          } else {
            window.location.href = "/";
          }
        })();
        true;
      `);
    }, []),
  );
  // ✅ When clicking Home tab AGAIN
  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
      if (navigation.isFocused()) {
        console.log("🏠 Tab clicked again");

        webViewRef.current?.injectJavaScript(`
          (function () {
            if (window.location.pathname !== "/") {
              window.location.href = "/";
            } else {
              window.scrollTo(0,0);
            }
          })();
        `);
      }
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      <CustomWebView ref={webViewRef} uri={SHOP_URLS.home} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
