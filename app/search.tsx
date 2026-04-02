// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import { SHOP_URLS } from "@/constants/shopUrls";

// export default function ProductsScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <WebView
//         source={{ uri: SHOP_URLS.search }}
//         javaScriptEnabled={true}
//         domStorageEnabled={true}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });
// import { useEffect, useRef } from "react";
// import { StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import CustomWebView from "@/components/ui/WebView";
// import { SHOP_URLS } from "@/constants/shopUrls";
// import { useNavigation } from "@react-navigation/native";

// export default function SearchScreen() {
//   const webViewRef = useRef<any>(null);
//   const navigation = useNavigation();
//   useEffect(() => {
//     const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
//       if (navigation.isFocused()) {
//         console.log("🏠 Tab clicked again");

//         webViewRef.current?.injectJavaScript(`
//           (function () {
//             if (window.location.pathname !== "/search") {
//               window.location.href = "/search";
//             } else {
//               window.scrollTo(0,0);
//             }
//           })();
//         `);
//       }
//     });

//     return unsubscribe;
//   }, [navigation]);
//   return (
//     <SafeAreaView style={styles.container}>
//       {/* <CustomWebView
//         // ref={webViewRef as any}
//         ref={webViewRef}
//         uri={SHOP_URLS.search}
//         injectedJS={AUTO_FOCUS_SEARCH}
//       /> */}
//       document.querySelector('.live-search-form-field').click()
//       <CustomWebView ref={webViewRef} uri={SHOP_URLS.search} />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
// });
import { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useNavigation } from "@react-navigation/native";

export default function SearchScreen() {
  const webViewRef = useRef<any>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
      if (navigation.isFocused()) {
        console.log("🏠 Tab clicked again");

        webViewRef.current?.injectJavaScript(`
          (function () {
            if (window.location.pathname !== "/search") {
              window.location.href = "/search";
            } else {
              window.scrollTo(0,0);
              // Focus and click the search field
              const searchField = document.querySelector('.live-search-form-field');
              if (searchField) {
                searchField.click();
                searchField.focus();
              }
            }
          })();
        `);
      }
    });

    return unsubscribe;
  }, [navigation]);

  // Inject JavaScript when the page loads initially
  const autoFocusScript = `
    (function() {
      setTimeout(function() {
        const searchField = document.querySelector('.live-search-form-field');
        if (searchField) {
          searchField.click();
          searchField.focus();
        }
      }, 500);
    })();
  `;

  return (
    <SafeAreaView style={styles.container}>
      <CustomWebView
        ref={webViewRef}
        uri={SHOP_URLS.search}
        injectedJS={autoFocusScript}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
