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
import { useFocusEffect } from "expo-router";
import { useRef, useState } from "react";
import { BackHandler, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { SHOP_URLS } from "@/constants/shopUrls";

export default function HomeScreen() {
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);

  // 🔙 Handle Android back button
  useFocusEffect(() => {
    const onBackPress = () => {
      if (canGoBack) {
        webViewRef.current?.goBack();
        return true; // prevent app exit
      }
      return false; // exit app if no history
    };

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress,
    );

    return () => subscription.remove();
  });

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: SHOP_URLS.home }}
        javaScriptEnabled
        domStorageEnabled
        onNavigationStateChange={(navState) => {
          setCanGoBack(navState.canGoBack);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
