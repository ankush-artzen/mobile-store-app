// import { useRef, useState } from "react";
// import {
//   ActivityIndicator,
//   Dimensions,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { WebView } from "react-native-webview";

// import { SHOP_URLS } from "@/constants/shopUrls";
// const { width, height } = Dimensions.get("window");

// const SHOW_ONLY_FOOTER = `
// (function() {
//   console.log('🚀 Starting footer extraction...');

//   function extractAndShowFooter() {
//     // Common footer selectors
//     const selectors = [
//       'footer',
//       '.footer',
//       '#footer',
//       '.site-footer',
//       '.main-footer',
//       '.footer-section',
//       '.footer-content',
//       '#colophon',
//       '.footer-widgets',
//       '[role="contentinfo"]',
//       'div[class*="footer"]',
//       'div[id*="footer"]'
//     ];

//     let footer = null;

//     // Find footer
//     for (const selector of selectors) {
//       footer = document.querySelector(selector);
//       if (footer && footer.innerText.trim().length > 0) {
//         console.log('✅ Found footer with selector:', selector);
//         break;
//       }
//     }

//     if (!footer) {
//       console.log('❌ No footer found, retrying...');
//       return false;
//     }

//     // Clone footer to avoid modifying original
//     const footerClone = footer.cloneNode(true);

//     // Remove unwanted elements from footer
//     const removeElements = footerClone.querySelectorAll('script, iframe, noscript, style, link[rel="stylesheet"]');
//     removeElements.forEach(el => el.remove());

//     // Clear body and set full screen
//     document.documentElement.style.margin = '0';
//     document.documentElement.style.padding = '0';
//     document.documentElement.style.width = '100%';
//     document.documentElement.style.height = '100%';

//     document.body.innerHTML = '';
//     document.body.style.margin = '0';
//     document.body.style.padding = '0';
//     document.body.style.width = '100%';
//     document.body.style.height = '100%';
//     document.body.style.backgroundColor = '#ffffff';
//     document.body.style.overflow = 'auto';

//     // Create full-screen container
//     const container = document.createElement('div');
//     container.style.width = '100%';
//     container.style.height = '100%';
//     container.style.minHeight = '100vh';
//     container.style.maxWidth = '100%';
//     container.style.margin = '0';
//     container.style.padding = '20px';
//     container.style.paddingBottom = '40px';
//     container.style.boxSizing = 'border-box';
//     container.style.overflow = 'auto';
//     container.style.display = 'flex';
//     container.style.flexDirection = 'column';

//     // Add footer to container
//     container.appendChild(footerClone);
//     document.body.appendChild(container);

//     // Add styles
//     const style = document.createElement('style');
//     style.textContent = \`
//       * {
//         margin: 0;
//         padding: 0;
//         box-sizing: border-box;
//       }

//       html, body {
//         width: 100%;
//         height: 100%;
//         margin: 0;
//         padding: 0;
//         overflow: auto;
//         -webkit-overflow-scrolling: touch;
//       }

//       body {
//         font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
//         line-height: 1.5;
//         color: #333;
//       }

//       img {
//         max-width: 100%;
//         height: auto;
//         display: block;
//       }

//       a {
//         color: #007AFF;
//         text-decoration: none;
//       }

//       a:active {
//         opacity: 0.7;
//       }

//       button, [role="button"] {
//         cursor: pointer;
//       }

//       /* Preserve footer styling */
//       footer, .footer, .site-footer {
//         width: 100%;
//       }

//       /* Make links clickable on mobile */
//       a, button, [onclick] {
//         cursor: pointer;
//         -webkit-tap-highlight-color: transparent;
//       }

//       /* Ensure footer takes full width */
//       .footer-wrapper {
//         width: 100%;
//       }
//     \`;
//     document.head.appendChild(style);

//     console.log('✅ Footer extracted and displayed successfully');

//     // Notify React Native that footer is ready
//     if (window.ReactNativeWebView) {
//       window.ReactNativeWebView.postMessage(JSON.stringify({
//         type: 'footer-ready',
//         success: true
//       }));
//     }

//     return true;
//   }

//   // Try multiple times with delays
//   let attempts = 0;
//   const maxAttempts = 10;

//   function tryExtract() {
//     attempts++;
//     console.log('Attempt ' + attempts + ' of ' + maxAttempts);

//     if (extractAndShowFooter()) {
//       console.log('✅ Success on attempt ' + attempts);
//       return true;
//     }

//     if (attempts < maxAttempts) {
//       setTimeout(tryExtract, 500);
//     } else {
//       console.log('❌ Failed to find footer after ' + maxAttempts + ' attempts');
//       document.body.innerHTML = '<div style="padding: 20px; text-align: center; font-family: system-ui;">Footer content not available</div>';
//       document.body.style.display = 'flex';
//       document.body.style.justifyContent = 'center';
//       document.body.style.alignItems = 'center';
//       document.body.style.height = '100vh';

//       // Notify React Native about failure
//       if (window.ReactNativeWebView) {
//         window.ReactNativeWebView.postMessage(JSON.stringify({
//           type: 'footer-ready',
//           success: false,
//           error: 'Footer not found'
//         }));
//       }
//     }
//     return false;
//   }

//   // Start extraction
//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', tryExtract);
//   } else {
//     tryExtract();
//   }

//   // Also watch for dynamic content
//   const observer = new MutationObserver(() => {
//     if (document.querySelector('footer, .footer, #footer')) {
//       extractAndShowFooter();
//       observer.disconnect();
//     }
//   });

//   observer.observe(document.body, {
//     childList: true,
//     subtree: true
//   });

//   // Stop observing after 5 seconds
//   setTimeout(() => observer.disconnect(), 5000);
// })();
// `;

// export default function SearchScreen() {
//   const webViewRef = useRef(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [footerReady, setFooterReady] = useState(false);
//   const [error, setError] = useState(null);

//   const handleMessage = (event: any) => {
//     try {
//       const data = JSON.parse(event.nativeEvent.data);
//       if (data.type === "footer-ready") {
//         if (data.success) {
//           console.log("🎉 Footer is ready, hiding loader");
//           setFooterReady(true);
//           setIsLoading(false);
//         } else {
//           console.log("❌ Footer extraction failed:", data.error);
//           setError(data.error || "Failed to load footer");
//           setIsLoading(false);
//         }
//       }
//     } catch (err) {
//       console.error("Error parsing message:", err);
//     }
//   };

//   const handleLoadEnd = () => {
//     console.log("✅ WebView loaded, waiting for footer extraction...");
//     // Keep loader visible until footer is ready
//   };

//   const handleError = (error: any) => {
//     console.error("❌ WebView error:", error.nativeEvent);
//     setError(error.nativeEvent.error ?? "Failed to load page");
//     setIsLoading(false);
//   };

//   return (
//     <View style={styles.fullScreenContainer}>
//       <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
//         {/* Loader overlay - covers entire screen */}
//         {isLoading && (
//           <View style={styles.loaderOverlay}>
//             <View style={styles.loaderContainer}>
//               <ActivityIndicator size="large" color="#007AFF" />
//             </View>
//           </View>
//         )}

//         {/* Error message - covers entire screen */}
//         {error && !isLoading && (
//           <View style={styles.errorContainer}>
//             <Text style={styles.errorText}>⚠️ Failed to load footer</Text>
//             <Text style={styles.errorSubText}>{error}</Text>
//           </View>
//         )}

//         {/* WebView - covers full screen */}
//         <View style={styles.webViewContainer}>
//           <WebView
//             ref={webViewRef}
//             source={{ uri: SHOP_URLS.search }}
//             injectedJavaScript={SHOW_ONLY_FOOTER}
//             injectedJavaScriptBeforeContentLoaded={SHOW_ONLY_FOOTER}
//             javaScriptEnabled={true}
//             domStorageEnabled={true}
//             onLoadStart={() => {
//               console.log("📱 WebView loading started");
//               setIsLoading(true);
//               setFooterReady(false);
//               setError(null);
//             }}
//             onLoadEnd={handleLoadEnd}
//             onError={handleError}
//             onMessage={handleMessage}
//             style={styles.webview}
//             webviewDebuggingEnabled={true}
//             cacheEnabled={false}
//             cacheMode="LOAD_NO_CACHE"
//             showsVerticalScrollIndicator={true}
//             showsHorizontalScrollIndicator={false}
//             scrollEnabled={true}
//           />
//         </View>
//       </SafeAreaView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   fullScreenContainer: {
//     flex: 1,
//     width: width,
//     height: height,
//     backgroundColor: "#fff",
//   },
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   webViewContainer: {
//     flex: 1,
//     width: "100%",
//     height: "100%",
//     backgroundColor: "#fff",
//   },
//   webview: {
//     flex: 1,
//     width: "100%",
//     height: "100%",
//     padding: 0,
//     margin: 0,
//     backgroundColor: "#fff",
//   },
//   loaderOverlay: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 999,
//     width: width,
//     height: height,
//   },
//   loaderContainer: {
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//     borderRadius: 12,
//     backgroundColor: "#fff",
//   },
//   loaderText: {
//     marginTop: 16,
//     fontSize: 16,
//     fontWeight: "500",
//     color: "#333",
//   },
//   loaderSubText: {
//     marginTop: 8,
//     fontSize: 14,
//     color: "#666",
//   },
//   errorContainer: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//     backgroundColor: "#fff",
//     zIndex: 999,
//     width: width,
//     height: height,
//   },
//   errorText: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#FF3B30",
//     marginBottom: 8,
//   },
//   errorSubText: {
//     fontSize: 14,
//     color: "#666",
//     textAlign: "center",
//   },
// });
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
