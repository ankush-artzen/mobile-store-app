// import {
//   DarkTheme,
//   DefaultTheme,
//   ThemeProvider,
// } from "@react-navigation/native";
// import { Stack } from "expo-router";
// import { StatusBar } from "expo-status-bar";
// import "react-native-reanimated";

// import { useColorScheme } from "@/hooks/use-color-scheme";

// export const unstable_settings = {
//   anchor: "(tabs)",
// };

// export default function RootLayout() {
//   const colorScheme = useColorScheme();

//   return (
//     <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
//       <Stack>
//         <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
//         <Stack.Screen
//           name="modal"
//           options={{ presentation: "modal", title: "Modal" }}
//         />
//       </Stack>
//       <StatusBar style="auto" />
//     </ThemeProvider>
//   );
// }
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

import { useEffect, useState } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loading, setLoading] = useState(true);
  const [isDown, setIsDown] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    checkServer();
  }, []);
  const API_URL = "https://my-hono-app.mern-artzen.workers.dev/api/status";
  const checkServer = async () => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();

      if (data.status === "down") {
        setIsDown(true);
        setMessage(data.message || "This APK is expired");
      } else {
        setIsDown(false);
      }
    } catch (err) {
      // ✅ IMPORTANT: allow app if API fails
      console.log("API failed, allowing app");
      setIsDown(false);
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Loading
  // if (loading) {
  //   return (
  //     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
  //       <ActivityIndicator size="large" />
  //       {/* <Text>C...</Text> */}
  //     </View>
  //   );
  // }
  // if (loading) {
  //   return (
  //     <View style={styles.splashContainer}>
  //       {/* Logo / App Name */}
  //       <Text style={styles.logo}>Giant Chemist</Text>

  //       {/* Subtitle */}
  //       <Text style={styles.tagline}>Fast • Simple • Reliable</Text>

  //       {/* Loader */}
  //       <ActivityIndicator size="large" color="#fff" />

  //       {/* Optional bottom text */}
  //       <Text style={styles.footer}>Loading...</Text>
  //     </View>
  //   );
  // }
  // // 🚫 Block ONLY if API says down
  // if (isDown) {
  //   return (
  //     <View
  //       style={{
  //         flex: 1,
  //         justifyContent: "center",
  //         alignItems: "center",
  //         padding: 20,
  //       }}
  //     >
  //       <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
  //         App Unavailable
  //       </Text>

  //       <Text style={{ textAlign: "center", color: "gray", marginBottom: 20 }}>
  //         {message}
  //       </Text>

  //       <Button title="Retry" onPress={checkServer} />
  //     </View>
  //   );
  // }

  // // ✅ Normal App
  // return (
  //   <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
  //     <Stack>
  //       <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  //       <Stack.Screen
  //         name="modal"
  //         options={{ presentation: "modal", title: "Modal" }}
  //       />
  //     </Stack>
  //     <StatusBar style="auto" />
  //   </ThemeProvider>
  // );
  // }
  if (loading) {
    return (
      <View style={styles.splashContainer}>
        <View style={styles.splashContent}>
          {/* Animated Logo */}
          <View style={styles.logoWrapper}>
            <Image
              source={require("@/assets/images/android-icon-foreground.png")}
              style={styles.logo}
            />
            <Text style={styles.logoText}>Giant Chemist</Text>
          </View>

          {/* Animated Loading Bar */}
          <View style={styles.loaderContainer}>
            <View style={styles.loaderTrack}>
              <Animated.View style={styles.loaderFill} />
            </View>
          </View>

          {/* Subtitle */}
          <Text style={styles.tagline}>Fast • Simple • Reliable</Text>

          {/* Status Message */}
          <Text style={styles.statusText}>Loading your experience...</Text>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>© 2026 Giant Chemist • v1.0.0</Text>
      </View>
    );
  }

  // 🚫 Block ONLY if API says down
  if (isDown) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorCard}>
          {/* Icon */}
          <View style={styles.errorIconWrapper}>
            <Text style={styles.errorIcon}>⚠️</Text>
          </View>

          {/* Title */}
          <Text style={styles.errorTitle}>Temporary Unavailable</Text>

          {/* Message */}
          <Text style={styles.errorMessage}>{message}</Text>

          {/* Retry Button */}
          <TouchableOpacity style={styles.retryButton} onPress={checkServer}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>

          {/* Help Text */}
          <Text style={styles.helpText}>
            This could be due to maintenance or network issues
          </Text>
        </View>
      </View>
    );
  }

  // ✅ Normal App
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{
            presentation: "modal",
            title: "Modal",
            animation: "slide_from_bottom",
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
const styles = StyleSheet.create({
  // Splash Screen Styles
  splashContainer: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  splashContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  logoWrapper: {
    alignItems: "center",
    marginBottom: 48,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  logoText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  loaderContainer: {
    width: "80%",
    marginBottom: 32,
  },
  loaderTrack: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    overflow: "hidden",
  },
  loaderFill: {
    width: "60%",
    height: "100%",
    backgroundColor: "#3b82f6",
    borderRadius: 2,
  },
  tagline: {
    fontSize: 14,
    color: "#94a3b8",
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  statusText: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 8,
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    textAlign: "center",
    color: "#475569",
    fontSize: 12,
  },

  // Error Screen Styles
  errorContainer: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
    maxWidth: 400,
    width: "100%",
  },
  errorIconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fef2f2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  errorIcon: {
    fontSize: 40,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 12,
    textAlign: "center",
  },
  errorMessage: {
    fontSize: 16,
    color: "#475569",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 24,
    minWidth: 200,
    alignItems: "center",
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  helpText: {
    fontSize: 12,
    color: "#94a3b8",
    textAlign: "center",
  },
});
// const styles = StyleSheet.create({
//   splashContainer: {
//     flex: 1,
//     backgroundColor: "#0f172a", // dark modern color
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   logo: {
//     fontSize: 32,
//     fontWeight: "bold",
//     color: "#fff",
//     marginBottom: 10,
//   },
//   tagline: {
//     fontSize: 14,
//     color: "#94a3b8",
//     marginBottom: 30,
//   },
//   footer: {
//     position: "absolute",
//     bottom: 40,
//     color: "#64748b",
//     fontSize: 12,
//   },
// });
