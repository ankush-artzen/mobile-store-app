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
