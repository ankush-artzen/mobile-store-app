import { useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useWebViewTabBehavior } from "@/hooks/useWebViewTabBehavior";
import { cartState, onCartUpdatedFromWebView } from "@/utils/cartStore";
import { registerForPushNotificationsAsync } from "@/utils/notifications";

export default function HomeScreen() {
  const cartUpdatedRef = useRef<boolean>(false);
  const webViewRef = useRef<any>(null);

  console.log("cartUpdatedRef", cartUpdatedRef.current);

  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  useWebViewTabBehavior({
    webViewRef,
    path: "/",
    name: "Home",
  });

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
      <CustomWebView
        ref={webViewRef}
        uri={SHOP_URLS.home}
        onCartUpdate={() => {
          console.log("🛒 Cart updated");
          onCartUpdatedFromWebView("Home");
          console.log("🛒 version =", cartState.version);
        }}
      />
    </SafeAreaView>
  );
}
