import { useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomWebView from "@/components/ui/WebView";
import { SHOP_URLS } from "@/constants/shopUrls";
import { useWebViewTabBehavior } from "@/hooks/useWebViewTabBehavior";
import { cartState } from "@/utils/cartStore";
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

          // ✅ Update global cart version
          cartState.version = (cartState.version || 0) + 1;
          console.log("🛒 version =", cartState.version);

          // Optional smart refresh (currently commented)
          /*
          webViewRef.current?.injectJavaScript(`
            (function () {
              console.log("🏠 Home smart refresh (onCartUpdate)");
              if (window.location.pathname === "/") {
                window.location.reload();
              } else {
                window.location.href = "/";
              }
            })();
            true;
          `);
          */
        }}
      />
    </SafeAreaView>
  );
}
// export default function HomeScreen() {
//   const webViewRef = useRef<any>(null);
//   const navigation = useNavigation();
//   const cartUpdatedRef = useRef(false);

//   useFocusEffect(
//     useCallback(() => {
//       webViewRef.current?.injectJavaScript(`
//         (function () {
//           console.log("🏠 Home smart refresh");

//           if (window.location.pathname === "/") {
//             // 🔥 FAST reload (no flicker feel)
//             window.location.replace(window.location.href);
//           } else {
//             window.location.href = "/";
//           }
//         })();
//         true;
//       `);
//     }, []),
//   );
//   // ✅ When clicking Home tab AGAIN
//   useEffect(() => {
//     const unsubscribe = navigation.addListener("tabPress" as any, (e) => {
//       if (navigation.isFocused()) {
//         console.log("🏠 Tab clicked again");

//         webViewRef.current?.injectJavaScript(`
//           (function () {
//             if (window.location.pathname !== "/") {
//               window.location.href = "/";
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
//     <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
//       <CustomWebView
//         ref={webViewRef}
//         uri={SHOP_URLS.home}
//         onCartUpdate={() => {
//           cartUpdatedRef.current = true;
//         }}
//       />
//     </SafeAreaView>
//   );
// }
// export default function HomeScreen() {
//   const cartUpdatedRef = useRef(false);
//   const webViewRef = useRef<any>(null);
//   const [expoPushToken, setExpoPushToken] = useState<string | null>(null);

//   useEffect(() => {
//     async function init() {
//       const token = await registerForPushNotificationsAsync();
//       setExpoPushToken(token);
//     }
//     init();
//   }, []);

//   const sendTestNotification = async () => {
//     if (!expoPushToken) {
//       alert("No push token ❌");
//       return;
//     }

//     try {
//       await fetch("https://exp.host/--/api/v2/push/send", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           to: expoPushToken,
//           title: "Giant Chemist App",
//           body: "welcome to the Giant Chemist app. This is a test notification",
//           data: {
//             url: "https://www.giantchemist.com",
//           },
//         }),
//       });

//       console.log("Notification sent ✅");
//     } catch (error) {
//       console.log("Error sending notification:", error);
//     }
//   };

//   return (
//     <SafeAreaView style={{ flex: 1 }} edges={["left", "top", "right"]}>
//       <View style={{ padding: 10 }}>
//         <Button title="Send Test Notification" onPress={sendTestNotification} />
//       </View>

//       <CustomWebView
//         ref={webViewRef}
//         uri={SHOP_URLS.home}
//         onCartUpdate={() => {
//           console.log("🛒 Cart updated");
//           cartState.version = (cartState.version || 0) + 1;
//         }}
//       />
//     </SafeAreaView>
//   );
// }
