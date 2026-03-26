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
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";

export default function ProductsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <CustomWebView uri={SHOP_URLS.products} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
