import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { SHOP_URLS } from "@/constants/shopUrls";

export default function ProductsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <WebView
        source={{ uri: SHOP_URLS.products }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
