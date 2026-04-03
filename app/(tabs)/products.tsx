import { cartState, onCartUpdatedFromWebView } from "@/utils/cartStore";
import { useNavigation } from "@react-navigation/native";
import { useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useWebViewTabBehavior } from "@/hooks/useWebViewTabBehavior";

export default function ProductsScreen() {
  const webViewRef = useRef<any>(null);
  const navigation = useNavigation();

  useWebViewTabBehavior({
    webViewRef,
    path: "/collections/all",
    name: "Products",
  });

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      <CustomWebView
        ref={webViewRef}
        uri={SHOP_URLS.products}
        onCartUpdate={() => {
          console.log("🛒 Cart updated");
          onCartUpdatedFromWebView("Products");
          console.log("🛒 version =", cartState.version);
        }}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1 },
});
