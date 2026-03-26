import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { HOME_ONLY_LOCK } from "@/utils/cartChekout";

export default function CartScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <CustomWebView uri={SHOP_URLS.cart} injectedJS={HOME_ONLY_LOCK} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
