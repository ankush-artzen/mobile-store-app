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
import React from "react";
import { Image, StyleSheet, View } from "react-native";

export type HeaderProps = {
  loading?: boolean;
};

export default function Header({ loading = false }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Logo */}
        <Image
          source={require("@/assets/images/Giant_Logo_854x243.png")} // 👈 your image path
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Optional loader */}
      {loading && <View style={styles.loadingBar} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
    backgroundColor: "#fff",
  },

  header: {
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    backgroundColor: "#fff",

    // shadow (same feel as before)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },

  logo: {
    maxHeight: 100, // from your CSS
    width: "100%",
    height: 40,

    // mimic object-fit + center
    resizeMode: "contain",
  },

  loadingBar: {
    height: 3,
    backgroundColor: "#000",
    width: "100%",
  },
});
