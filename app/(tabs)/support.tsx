import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Dimensions,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { SHOP_URLS } from "@/constants/shopUrls";

const { width, height } = Dimensions.get("window");

const SHOW_ONLY_FOOTER = `
(function() {
  console.log('🚀 Starting footer extraction...');
  
  function extractAndShowFooter() {
    // Common footer selectors
    const selectors = [
      'footer',
      '.footer',
      '#footer',
      '.site-footer',
      '.main-footer',
      '.footer-section',
      '.footer-content',
      '#colophon',
      '.footer-widgets',
      '[role="contentinfo"]',
      'div[class*="footer"]',
      'div[id*="footer"]'
    ];
    
    let footer = null;
    
    // Find footer
    for (const selector of selectors) {
      footer = document.querySelector(selector);
      if (footer && footer.innerText.trim().length > 0) {
        console.log('✅ Found footer with selector:', selector);
        break;
      }
    }
    
    if (!footer) {
      console.log('❌ No footer found, retrying...');
      return false;
    }
    
    // Clone footer to avoid modifying original
    const footerClone = footer.cloneNode(true);
    
    // Remove unwanted elements from footer
    const removeElements = footerClone.querySelectorAll('script, iframe, noscript, style, link[rel="stylesheet"]');
    removeElements.forEach(el => el.remove());
    
    // Clear body and set full screen
    document.documentElement.style.margin = '0';
    document.documentElement.style.padding = '0';
    document.documentElement.style.width = '100%';
    document.documentElement.style.height = '100%';
    
    document.body.innerHTML = '';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.overflow = 'auto';
    
    // Create full-screen container
    const container = document.createElement('div');
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.minHeight = '100vh';
    container.style.maxWidth = '100%';
    container.style.margin = '0';
    container.style.padding = '20px';
    container.style.paddingBottom = '40px';
    container.style.boxSizing = 'border-box';
    container.style.overflow = 'auto';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    
    // Add footer to container
    container.appendChild(footerClone);
    document.body.appendChild(container);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = \`
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      html, body {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
        overflow: auto;
        -webkit-overflow-scrolling: touch;
      }
      
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        line-height: 1.5;
        color: #333;
      }
      
      img {
        max-width: 100%;
        height: auto;
        display: block;
      }
      
      a {
        color: #007AFF;
        text-decoration: none;
      }
      
      a:active {
        opacity: 0.7;
      }
      
      button, [role="button"] {
        cursor: pointer;
      }
      
      /* Preserve footer styling */
      footer, .footer, .site-footer {
        width: 100%;
      }
      
      /* Make links clickable on mobile */
      a, button, [onclick] {
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      
      /* Ensure footer takes full width */
      .footer-wrapper {
        width: 100%;
      }
    \`;
    document.head.appendChild(style);
    
    console.log('✅ Footer extracted and displayed successfully');
    
    // Notify React Native that footer is ready
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'footer-ready',
        success: true
      }));
    }
    
    return true;
  }
  
  // Try multiple times with delays
  let attempts = 0;
  const maxAttempts = 10;
  
  function tryExtract() {
    attempts++;
    console.log('Attempt ' + attempts + ' of ' + maxAttempts);
    
    if (extractAndShowFooter()) {
      console.log('✅ Success on attempt ' + attempts);
      return true;
    }
    
    if (attempts < maxAttempts) {
      setTimeout(tryExtract, 500);
    } else {
      console.log('❌ Failed to find footer after ' + maxAttempts + ' attempts');
      document.body.innerHTML = '<div style="padding: 20px; text-align: center; font-family: system-ui;">Footer content not available</div>';
      document.body.style.display = 'flex';
      document.body.style.justifyContent = 'center';
      document.body.style.alignItems = 'center';
      document.body.style.height = '100vh';
      
      // Notify React Native about failure
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'footer-ready',
          success: false,
          error: 'Footer not found'
        }));
      }
    }
    return false;
  }
  
  // Start extraction
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryExtract);
  } else {
    tryExtract();
  }
  
  // Also watch for dynamic content
  const observer = new MutationObserver(() => {
    if (document.querySelector('footer, .footer, #footer')) {
      extractAndShowFooter();
      observer.disconnect();
    }
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // Stop observing after 5 seconds
  setTimeout(() => observer.disconnect(), 5000);
})();
`;

export default function SearchScreen() {
  const webViewRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [footerReady, setFooterReady] = useState(false);
  const [error, setError] = useState(null);

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === "footer-ready") {
        if (data.success) {
          console.log("🎉 Footer is ready, hiding loader");
          setFooterReady(true);
          setIsLoading(false);
        } else {
          console.log("❌ Footer extraction failed:", data.error);
          setError(data.error || "Failed to load footer");
          setIsLoading(false);
        }
      }
    } catch (err) {
      console.error("Error parsing message:", err);
    }
  };

  const handleLoadEnd = () => {
    console.log("✅ WebView loaded, waiting for footer extraction...");
    // Keep loader visible until footer is ready
  };

  const handleError = (error: any) => {
    console.error("❌ WebView error:", error.nativeEvent);
    setError(error.nativeEvent.error ?? "Failed to load page");
    setIsLoading(false);
  };

  return (
    <View style={styles.fullScreenContainer}>
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        {/* Loader overlay - covers entire screen */}
        {isLoading && (
          <View style={styles.loaderOverlay}>
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#007AFF" />
              <Text style={styles.loaderText}>Loading footer content...</Text>
              <Text style={styles.loaderSubText}>Please wait</Text>
            </View>
          </View>
        )}

        {/* Error message - covers entire screen */}
        {error && !isLoading && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ Failed to load footer</Text>
            <Text style={styles.errorSubText}>{error}</Text>
          </View>
        )}

        {/* WebView - covers full screen */}
        <View style={styles.webViewContainer}>
          <WebView
            ref={webViewRef}
            source={{ uri: SHOP_URLS.search }}
            injectedJavaScript={SHOW_ONLY_FOOTER}
            injectedJavaScriptBeforeContentLoaded={SHOW_ONLY_FOOTER}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            onLoadStart={() => {
              console.log("📱 WebView loading started");
              setIsLoading(true);
              setFooterReady(false);
              setError(null);
            }}
            onLoadEnd={handleLoadEnd}
            onError={handleError}
            onMessage={handleMessage}
            style={styles.webview}
            webviewDebuggingEnabled={true}
            cacheEnabled={false}
            cacheMode="LOAD_NO_CACHE"
            showsVerticalScrollIndicator={true}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: "#fff",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  webViewContainer: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },
  webview: {
    flex: 1,
    width: "100%",
    height: "100%",
    padding: 0,
    margin: 0,
    backgroundColor: "#fff",
  },
  loaderOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    width: width,
    height: height,
  },
  loaderContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  loaderText: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  loaderSubText: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
  },
  errorContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    zIndex: 999,
    width: width,
    height: height,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF3B30",
    marginBottom: 8,
  },
  errorSubText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});
