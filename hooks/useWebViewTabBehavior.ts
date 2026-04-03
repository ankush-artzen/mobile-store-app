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
  const tabKey = name;
  const cancelPendingSyncRef = useRef<(() => void) | null>(null);

  const runSmartRefresh = useCallback(
    (source: string) => {
      const pathJson = JSON.stringify(path);
      webViewRef.current?.injectJavaScript(`
      (function () {
        var targetPath = ${pathJson};
        function norm(p) {
          if (!p || p === "") return "/";
          var s = p;
          while (s.length > 1 && s.charAt(s.length - 1) === "/") {
            s = s.slice(0, -1);
          }
          return s === "" ? "/" : s;
        }
        var cur = norm(window.location.pathname);
        var target = norm(targetPath);
        console.log("🚀 ${name} refresh (${source})", cur, target);
        if (cur === target) {
          console.log("⚡ Same page → reload");
          window.location.reload();
        } else {
          console.log("➡️ Navigate to", targetPath);
          window.location.href = targetPath;
        }
      })();
      true;
    `);
    },
    [webViewRef, path, name],
  );

  const enqueuePendingCartSync = useCallback(
    (source: string) => {
      cancelPendingSyncRef.current?.();

      let cancelled = false;
      let timeoutId: ReturnType<typeof setTimeout> | undefined;

      const cancel = () => {
        cancelled = true;
        if (timeoutId) clearTimeout(timeoutId);
      };
      cancelPendingSyncRef.current = cancel;

      const tick = (attempt: number) => {
        if (cancelled) return;

        const globalVersion = cartState.version || 0;
        const lastSeen = cartState.seenByTab[tabKey] ?? 0;

        if (globalVersion <= lastSeen) {
          cancelPendingSyncRef.current = null;
          return;
        }

        if (!webViewRef.current) {
          if (attempt < 30) {
            timeoutId = setTimeout(() => tick(attempt + 1), 48);
          }
          return;
        }

        console.log(
          `🔄 [${name}] ${source} | applying sync | global=${globalVersion} | lastSeen=${lastSeen}`,
        );
        runSmartRefresh(source);
        cartState.seenByTab[tabKey] = globalVersion;
        cancelPendingSyncRef.current = null;
      };

      tick(0);
    },
    [tabKey, name, runSmartRefresh, webViewRef],
  );

  useFocusEffect(
    useCallback(() => {
      enqueuePendingCartSync("FOCUS");
      return () => {
        cancelPendingSyncRef.current?.();
        cancelPendingSyncRef.current = null;
      };
    }, [enqueuePendingCartSync]),
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress" as any, () => {
      if (!navigation.isFocused()) {
        return;
      }

      const globalVersion = cartState.version || 0;
      const lastSeen = cartState.seenByTab[tabKey] ?? 0;
      const hasPendingCart = globalVersion > lastSeen;

      if (hasPendingCart) {
        enqueuePendingCartSync("TAB");
        return;
      }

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
    });

    return unsubscribe;
  }, [navigation, name, path, tabKey, enqueuePendingCartSync, webViewRef]);
};
