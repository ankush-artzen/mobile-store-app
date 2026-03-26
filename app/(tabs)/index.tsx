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
import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { HOME_ONLY_LOCK } from "@/utils/cartChekout";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <CustomWebView uri={SHOP_URLS.home} injectedJS={HOME_ONLY_LOCK} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
