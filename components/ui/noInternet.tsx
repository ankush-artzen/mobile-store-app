import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import Animated, {
    FadeIn,
    FadeInDown,
    SlideInDown,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
    ZoomIn,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

type Props = {
  onRetry: () => void;
  isRetrying?: boolean;
};

export default function NoInternet({ onRetry, isRetrying = false }: Props) {
  const scale = useSharedValue(1);
  const rotateZ = useSharedValue(0);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1000 }),
        withTiming(1, { duration: 1000 }),
      ),
      -1,
      true,
    );

    rotateZ.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: 800 }),
        withTiming(5, { duration: 800 }),
      ),
      -1,
      true,
    );
  }, []);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotateZ: `${rotateZ.value}deg` }],
  }));

  const handlePress = () => {
    if (!isRetrying) onRetry();
  };

  return (
    <LinearGradient colors={["#f9fafb", "#f3f4f6"]} style={styles.container}>
      <Animated.View
        entering={ZoomIn.duration(500)}
        style={styles.contentWrapper}
      >
        {/* ICON (Safe fallback) */}
        <Animated.View style={[styles.iconWrapper, animatedIconStyle]}>
          <View style={styles.iconBackground}>
            {/* If icon fails, emoji still shows */}
            <Text style={{ fontSize: 50 }}>📡</Text>
            {/* Uncomment if fonts working */}
            {/* <Ionicons name="cloud-offline-outline" size={56} color="#ff4d4f" /> */}
          </View>
        </Animated.View>

        {/* TEXT */}
        <Animated.View
          entering={FadeInDown.duration(600)}
          style={styles.textContainer}
        >
          <Text style={styles.title}>No Internet Connection</Text>

          <View style={styles.divider} />

          <Text style={styles.subtitle}>
            Oops! You are offline.{"\n"}
            <Text style={styles.subtitleLight}>
              Check your connection and try again.
            </Text>
          </Text>
        </Animated.View>

        {/* BUTTON */}
        <Animated.View entering={SlideInDown.duration(500)}>
          <TouchableOpacity
            style={[styles.button, isRetrying && styles.buttonDisabled]}
            onPress={handlePress}
            disabled={isRetrying}
          >
            <LinearGradient
              colors={isRetrying ? ["#6c6c6c", "#5a5a5a"] : ["#111", "#1a1a1a"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>
                {isRetrying ? "Connecting..." : "Try Again"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* HELP */}
        <Animated.Text entering={FadeIn.duration(400)} style={styles.helpText}>
          💡 Check WiFi / Mobile Data
        </Animated.Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  contentWrapper: {
    alignItems: "center",
    width: "100%",
    maxWidth: 400,
  },
  iconWrapper: {
    marginBottom: 24,
  },
  iconBackground: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 100,
    elevation: 8,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 32,
    width: "100%",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 16,
    textAlign: "center",
  },
  divider: {
    width: 60,
    height: 3,
    backgroundColor: "#ff4d4f",
    borderRadius: 2,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 15,
    color: "#4b5563",
    textAlign: "center",
  },
  subtitleLight: {
    color: "#9ca3af",
    fontSize: 14,
  },
  button: {
    width: width - 80,
    maxWidth: 280,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 24,
  },
  buttonGradient: {
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  helpText: {
    fontSize: 12,
    color: "#9ca3af",
    textAlign: "center",
  },
});
