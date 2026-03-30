import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      {/* <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="magnifyingglass" color={color} />
          ),
        }}
      /> */}
      <Tabs.Screen
        name="products"
        options={{
          title: "Products",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="square.grid.2x2.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="cart.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="person.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="support"
        options={{
          title: "Support",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="questionmark.circle.fill"
              color={color}
            />
          ),
        }}
      />
      {/* <Tabs.Screen
        name="wishlist"
        options={{
          title: "Wishlist",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="heart.fill" color={color} />
          ),
        }}
      /> */}
    </Tabs>
    // <Stack
    //   screenOptions={{
    //     headerShown: false,
    //   }}
    // />
  );
}
// import { Stack } from "expo-router";
// import * as SecureStore from "expo-secure-store";
// import React, { useEffect, useState } from "react";
// import { ActivityIndicator, Alert, BackHandler, View } from "react-native";

// import { useColorScheme } from "@/hooks/use-color-scheme";

// const EXPIRATION_KEY = "app_expiration_date";

// export default function TabLayout() {
//   const colorScheme = useColorScheme();
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const checkExpiration = async () => {
//       try {
//         let expirationDateStr = await SecureStore.getItemAsync(EXPIRATION_KEY);
//         let expirationDate;

//         if (!expirationDateStr) {
//           // First time running - set expiration to 1 hour from now
//           expirationDate = new Date();
//           expirationDate.setHours(expirationDate.getHours() + 1);
//           await SecureStore.setItemAsync(
//             EXPIRATION_KEY,
//             expirationDate.toISOString(),
//           );
//         } else {
//           expirationDate = new Date(expirationDateStr);
//         }

//         const now = new Date();

//         if (now > expirationDate) {
//           Alert.alert(
//             "App Expired",
//             "Your trial period has ended. The app will now close.",
//             [
//               {
//                 text: "Exit",
//                 onPress: () => BackHandler.exitApp(),
//                 style: "cancel",
//               },
//             ],
//             { cancelable: false },
//           );
//         }
//       } catch (error) {
//         console.error("Failed to check expiration:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     checkExpiration();
//   }, []);

//   if (isLoading) {
//     return (
//       <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   return (
//     <Stack
//       screenOptions={{
//         headerShown: false,
//       }}
//     />
//   );
// }
