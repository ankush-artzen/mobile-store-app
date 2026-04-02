// import type { WebViewHandle } from "@/components/ui/WebView";
// import { cartState } from "@/utils/cartStore";
// import { useFocusEffect, useNavigation } from "@react-navigation/native";
// import type { RefObject } from "react";
// import { useCallback, useEffect } from "react";

// type UseWebViewTabBehaviorParams = {
//   webViewRef: RefObject<WebViewHandle | null>;
//   path: string;
//   name?: string;
// };

// export const useWebViewTabBehavior = ({
//   webViewRef,
//   path,
//   name = "Screen",
// }: UseWebViewTabBehaviorParams) => {
//   const navigation = useNavigation();

//   // 🔄 Focus logic
//   useFocusEffect(
//     useCallback(() => {
//       if (cartState.updated) {
//         console.log(`🔄 Refresh ${name} on focus`);

//         webViewRef.current?.injectJavaScript(`
//           (function () {
//             console.log("${name} smart refresh (focus)");

//             if (window.location.pathname === "${path}") {
//               window.location.reload();
//             } else {
//               window.location.href = "${path}";
//             }
//           })();
//           true;
//         `);

//         cartState.updated = false;
//       }
//     }, [name, path, webViewRef]),
//   );

//   // 👆 Tab press logic
//   useEffect(() => {
//     const unsubscribe = navigation.addListener("tabPress" as any, () => {
//       if (navigation.isFocused()) {
//         console.log(`📌 ${name} tab clicked`);

//         if (cartState.updated) {
//           console.log(`🔄 Refresh ${name}`);

//           webViewRef.current?.injectJavaScript(`
//             (function () {
//               if (window.location.pathname === "${path}") {
//                 window.location.reload();
//               } else {
//                 window.location.href = "${path}";
//               }
//             })();
//             true;
//           `);

//           cartState.updated = false;
//         } else {
//           console.log("✅ No refresh");

//           webViewRef.current?.injectJavaScript(`
//             (function () {
//               if (window.location.pathname !== "${path}") {
//                 window.location.href = "${path}";
//               } else {
//                 window.scrollTo(0, 0);
//               }
//             })();
//             true;
//           `);
//         }
//       }
//     });

//     return unsubscribe;
//   }, [name, navigation, path, webViewRef]);
// };
import { cartState } from "@/utils/cartStore";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { RefObject } from "react";
import { useCallback, useEffect, useRef } from "react";

type UseWebViewTabBehaviorParams = {
  webViewRef: RefObject<any | null>;
  path: string;
  name?: string;
};

export const useWebViewTabBehavior = ({
  webViewRef,
  path,
  name = "Screen",
}: UseWebViewTabBehaviorParams) => {
  const navigation = useNavigation();

  // const lastSeenVersion = useRef(cartState.version);
  const lastSeenVersion = useRef<number>(-1);
  const runSmartRefresh = (source: string) => {
    webViewRef.current?.injectJavaScript(`
      (function () {
        console.log("🚀 ${name} refresh (${source})");
  
        if (window.location.pathname === "${path}") {
          console.log("⚡ Same page → update cart only");
  
          // ✅ NO reload — just update cart UI
          window.dispatchEvent(new Event('cart-updated'));
  
        } else {
          console.log("➡️ Navigate to ${path}");
          window.location.href = "${path}";
        }
      })();
      true;
    `);
  };
  // const runSmartRefresh = (source: string) => {
  //   webViewRef.current?.injectJavaScript(`
  //     (function () {
  //       console.log("🚀 ${name} refresh (${source})");

  //       if (window.location.pathname === "${path}") {
  //         console.log("🛑 Same page → skip reload");
  //       } else {
  //         console.log("➡️ Navigate to ${path}");
  //         window.location.href = "${path}";
  //       }
  //     })();
  //     true;
  //   `);
  // };
  //   const runSmartRefresh = (source: string) => {
  //     console.log(
  //       `🚀 [${name}] ${source} → running refresh | globalVersion=${cartState.version} | lastSeen=${lastSeenVersion.current}`,
  //     );

  //     webViewRef.current?.injectJavaScript(`
  //       (function () {
  //         console.log("🚀 ${name} refresh triggered (${source})");

  //         if (window.location.pathname === "${path}") {
  //           console.log("🔁 Reloading same page");
  //           window.location.reload();
  //         } else {
  //           console.log("➡️ Navigating to ${path}");
  //           window.location.href = "${path}";
  //         }
  //       })();
  //       true;
  //     `);
  //   };

  // 🔄 Focus
  useFocusEffect(
    useCallback(() => {
      //   const hasUpdate = lastSeenVersion.current !== cartState.version;
      const safeGlobalVersion = Number.isFinite(cartState.version)
        ? cartState.version
        : 0;

      const hasUpdate = lastSeenVersion.current !== safeGlobalVersion;
      console.log(
        `👀 [${name}] FOCUS | global=${cartState.version} | lastSeen=${lastSeenVersion.current} | hasUpdate=${hasUpdate}`,
      );

      if (hasUpdate) {
        runSmartRefresh("FOCUS");

        lastSeenVersion.current = cartState.version;

        console.log(
          `✅ [${name}] Updated lastSeenVersion → ${lastSeenVersion.current}`,
        );
      } else {
        console.log(`⏭️ [${name}] Skip refresh (focus)`);
      }
    }, [name, path]),
  );

  // 👆 Tab press
  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress" as any, () => {
      if (navigation.isFocused()) {
        const hasUpdate = lastSeenVersion.current !== cartState.version;

        console.log(
          `👆 [${name}] TAB CLICK | global=${cartState.version} | lastSeen=${lastSeenVersion.current} | hasUpdate=${hasUpdate}`,
        );

        if (hasUpdate) {
          runSmartRefresh("TAB");

          lastSeenVersion.current = cartState.version;

          console.log(
            `✅ [${name}] Updated lastSeenVersion → ${lastSeenVersion.current}`,
          );
        } else {
          console.log(`⏭️ [${name}] No refresh (tab)`);

          webViewRef.current?.injectJavaScript(`
            (function () {
              console.log("📍 ${name} normal navigation");

              if (window.location.pathname !== "${path}") {
                window.location.href = "${path}";
              } else {
                console.log("⬆️ Scroll to top");
                window.scrollTo(0, 0);
              }
            })();
            true;
          `);
        }
      }
    });

    return unsubscribe;
  }, [navigation, name, path]);
};
