import { FontAwesome, MaterialIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SupportScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = () => {
    if (!email) {
      setEmailError("Please enter your email address");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }
    Alert.alert(
      "Success!",
      "Subscribed successfully! Check your inbox for updates.",
    );
    setEmail("");
    setEmailError("");
  };

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      Alert.alert("Error", "Could not open link");
    });
  };

  const handlePhoneCall = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      Alert.alert("Error", "Could not make call");
    });
  };

  const handleNavigation = (screen: string) => {
    const routeMap: Record<
      string,
      | "/"
      | "/(tabs)/search"
      | "/(tabs)/products"
      | "/(tabs)/cart"
      | "/(tabs)/account"
      | "/(tabs)/support"
    > = {
      Home: "/",
      "View Catalogue": "/(tabs)/products",
      "Brands A-Z": "/(tabs)/products",
      "Naturopath Dispensary": "/(tabs)/products",
      "Mobility & Support Equipment": "/(tabs)/products",
      "About Us": "/(tabs)/account",
      FAQs: "/(tabs)/support",
      Careers: "/(tabs)/support",
      "Contact Us": "/(tabs)/support",
      Cart: "/(tabs)/cart",
      Account: "/(tabs)/account",
      Search: "/(tabs)/search",
      Support: "/(tabs)/support",
    };

    const route = routeMap[screen];
    if (route) {
      router.push(route as any);
      return;
    }

    Alert.alert("Coming soon", `${screen} page is not linked yet.`);
  };

  const handleEmailPress = () => {
    Linking.openURL("mailto:info@giantchemist.com.au").catch(() => {
      Alert.alert("Error", "Could not open email app");
    });
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* FOLLOW US */}
      <View style={styles.section}>
        <Text style={styles.heading}>Follow Us</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              openLink("https://www.facebook.com/Giantchemistharbourtown/")
            }
          >
            <Icon name={"facebook" as any} size={24} color="#1877f2" />
            <Text style={styles.socialText}>Facebook</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => openLink("https://www.instagram.com/Giantchemist/")}
          >
            <FontAwesome name="instagram" size={24} color="#e4405f" />
            <Text style={styles.socialText}>Instagram</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => openLink("https://tiktok.com/@giantchemist")}
          >
            <Icon name={"music-video" as any} size={24} color="#000" />
            <Text style={styles.socialText}>TikTok</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* QUICK LINKS */}
      {/* <View style={styles.section}>
        <Text style={styles.heading}>Quick Links</Text>
        {[
          { name: "View Catalogue", icon: "book" },
          { name: "Brands A-Z", icon: "view-list" },
          { name: "Naturopath Dispensary", icon: "local-pharmacy" },
          { name: "Mobility & Support Equipment", icon: "accessible" },
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.linkItem}
            onPress={() => handleNavigation(item.name)}
          >
            <Icon name={item.icon as any} size={20} color="#007bff" />
            <Text style={styles.link}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View> */}

      {/* LEARN MORE */}
      {/* <View style={styles.section}>
        <Text style={styles.heading}>Learn More</Text>
        {[
          { name: "Home", icon: "home" },
          { name: "About Us", icon: "info" },
          { name: "FAQs", icon: "help" },
          { name: "Careers", icon: "work" },
          { name: "Contact Us", icon: "contact-mail" },
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.linkItem}
            onPress={() => handleNavigation(item.name)}
          >
            <Icon name={item.icon as any} size={20} color="#007bff" />
            <Text style={styles.link}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View> */}

      {/* STORE INFO */}
      <View style={styles.section}>
        <Text style={styles.heading}>Giant Chemist Harbour Town</Text>
        <TouchableOpacity
          style={styles.infoItem}
          onPress={() =>
            openLink("https://maps.apple.com/?address=Biggera+Waters+QLD+4216")
          }
        >
          <Icon name="location-on" size={20} color="#555" />
          <Text style={styles.text}>
            Harbour Town Premium Outlets{"\n"}
            Corner Brisbane Rd & Oxley Dr{"\n"}
            Biggera Waters QLD 4216
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.infoItem}
          onPress={() => handlePhoneCall("0755293444")}
        >
          <Icon name="phone" size={20} color="#555" />
          <Text style={styles.link}>(07) 5529 3444</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoItem} onPress={handleEmailPress}>
          <Icon name="email" size={20} color="#555" />
          <Text style={styles.link}>info@giantchemist.com.au</Text>
        </TouchableOpacity>
      </View>

      {/* POLICIES */}
      <View style={styles.section}>
        <Text style={styles.heading}>Policies</Text>
        {[
          {
            name: "Terms & Conditions",
            url: "https://giantchemistharbourtown.com.au/pages/terms-conditions",
          },
          {
            name: "Privacy Policy",
            url: "https://giantchemistharbourtown.com.au/pages/privacy-policy",
          },
          {
            name: "Refunds & Returns Policy",
            url: "https://giantchemistharbourtown.com.au/pages/refunds-returns-policy",
          },
          {
            name: "Shipping Policy",
            url: "https://giantchemistharbourtown.com.au/pages/shipping-policy",
          },
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.linkItem}
            onPress={() => openLink(item.url)}
          >
            <Icon name="policy" size={20} color="#007bff" />
            <Text style={styles.link}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* FOOTER */}
      <View style={styles.footerContainer}>
        <Text style={styles.footer}>© 2026 Giant Chemist Harbour Town</Text>
        <Text style={styles.footerVersion}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    paddingTop: 50,
    backgroundColor: "#fff",
  },
  contentContainer: {
    paddingBottom: 40,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1a1a1a",
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: "#555",
    flex: 1,
  },
  link: {
    fontSize: 14,
    color: "#007bff",
    marginLeft: 12,
    flex: 1,
  },
  linkItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 8,
  },
  socialButton: {
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f8f8f8",
    flex: 1,
    marginHorizontal: 5,
  },
  socialText: {
    marginTop: 8,
    fontSize: 12,
    color: "#333",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    marginTop: 12,
    backgroundColor: "#fafafa",
  },
  inputIcon: {
    padding: 12,
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  errorText: {
    color: "#dc3545",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 12,
  },
  footerContainer: {
    marginTop: 20,
    paddingTop: 20,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    alignItems: "center",
  },
  footer: {
    textAlign: "center",
    color: "#888",
    fontSize: 12,
  },
  footerVersion: {
    textAlign: "center",
    color: "#aaa",
    fontSize: 10,
    marginTop: 8,
  },
});
