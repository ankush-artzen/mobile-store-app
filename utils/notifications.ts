import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

export async function registerForPushNotificationsAsync() {
  try {
    console.log("🚀 Start");

    if (!Device.isDevice) {
      console.log("❌ Not physical device");
      return;
    }

    const { status } = await Notifications.requestPermissionsAsync();
    console.log("Permission:", status);

    if (status !== "granted") {
      console.log("❌ Permission denied");
      return;
    }

    const tokenResponse = await Notifications.getExpoPushTokenAsync();
    console.log("FULL RESPONSE:", tokenResponse);

    const token = tokenResponse.data;
    console.log("✅ TOKEN:", token);

    return token;
  } catch (err) {
    console.log("❌ ERROR:", err);
  }
}
