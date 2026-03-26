// import { LinearGradient } from "expo-linear-gradient";
// import React from "react";
// import {
//   ActivityIndicator,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export type HeaderProps = {
//   title: string;
//   onRefresh: () => void;
//   loading?: boolean;
//   colors?: [string, string];
// };

// export default function Header({
//   title,
//   onRefresh,
//   loading = false,
//   colors = ["#4287f5", "#0c63ed"],
// }: HeaderProps) {
//   return (
//     <View>
//       <LinearGradient
//         colors={colors}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 0 }}
//         style={styles.header}
//       >
//         <Text style={styles.title}>{title}</Text>

//         <TouchableOpacity onPress={onRefresh} style={styles.refreshButton}>
//           <Text style={styles.refreshIcon}>⟳</Text>
//         </TouchableOpacity>
//       </LinearGradient>

//       {loading && (
//         <View style={styles.loader}>
//           <ActivityIndicator size="small" color="#667eea" />
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     height: 60,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   title: {
//     left: 0,
//     right: 0,
//     textAlign: "center",
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#ffffff",
//   },
//   refreshButton: {
//     padding: 8,
//     borderRadius: 8,
//     backgroundColor: "rgba(255,255,255,0.2)",
//     width: 38,
//     height: 38,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   refreshIcon: {
//     fontSize: 18,
//     color: "#ffffff",
//   },
//   loader: {
//     position: "absolute",
//     top: 70,
//     left: 0,
//     right: 0,
//     alignItems: "center",
//     zIndex: 1,
//   },
// });
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export type HeaderProps = {
  title: string;
  onRefresh: () => void;
  loading?: boolean;
  colors?: [string, string];
};

export default function Header({
  title,
  onRefresh,
  loading = false,
  colors = ["#4facfe", "#00f2fe"],
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        {/* Left Spacer (for perfect centering) */}
        <View style={styles.side} />

        {/* Title */}
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>

        {/* Refresh Button */}
        <TouchableOpacity onPress={onRefresh} style={styles.refreshButton}>
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Ionicons name="refresh" size={18} color="#fff" />
          )}
        </TouchableOpacity>
      </LinearGradient>

      {/* Optional subtle loader bar */}
      {loading && <View style={styles.loadingBar} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
  },
  header: {
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  side: {
    width: 40,
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
  refreshButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingBar: {
    height: 3,
    backgroundColor: "#00f2fe",
    width: "100%",
  },
});
