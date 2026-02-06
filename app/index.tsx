import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    setTimeout(() => {
      router.replace("./login");
    }, 2500);
  }, []);

  return (
    <LinearGradient
      colors={["#0066cc", "#00d4ff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="cloud-outline" size={80} color="#fff" />
        </View>
        <Text style={styles.appName}>WeatherApp</Text>
        <Text style={styles.tagline}>Real-time Weather Updates</Text>
        <View style={styles.loader}>
          <View style={[styles.loaderDot, { animationDelay: "0s" }]} />
          <View style={[styles.loaderDot, { animationDelay: "0.3s" }]} />
          <View style={[styles.loaderDot, { animationDelay: "0.6s" }]} />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: 24,
    opacity: 0.95,
  },
  appName: {
    fontSize: 48,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 12,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 40,
    fontWeight: "500",
    letterSpacing: 0.5,
  },
  loader: {
    flexDirection: "row",
    gap: 8,
  },
  loaderDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.6)",
  },
});
