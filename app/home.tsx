import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Modal,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

type WeatherData = {
  temperature: number;
  windspeed: number;
};

export default function Home() {
  const { user } = useAuth();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [city, setCity] = useState<string>("Detecting location...");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const fetchWeather = async (lat: number, lon: number) => {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
    );
    const data = await res.json();
    setWeather(data.current_weather);
  };

  const getLocationByGPS = async (): Promise<boolean> => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") return false;

    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;

    const address = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    if (address.length > 0) {
      setCity(
        address[0].city ||
          address[0].district ||
          address[0].region ||
          "Your Location",
      );
    }

    await fetchWeather(latitude, longitude);
    return true;
  };

  const getLocationByIP = async () => {
    try {
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();

      setCity(data.city || "Your City");
      await fetchWeather(data.latitude, data.longitude);
    } catch {
      setCity("Unable to detect location");
    }
  };

  const loadWeather = async () => {
    try {
      const gpsSuccess = await getLocationByGPS();
      if (!gpsSuccess) {
        await getLocationByIP();
      }
    } catch {
      await getLocationByIP();
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadWeather();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Header title="Weather Today" />
        <TouchableOpacity
          style={styles.profileIcon}
          onPress={() => setShowProfileModal(true)}
        >
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || "User"}</Text>
            <Text style={styles.profileEmail}>
              {user?.email || "user@example.com"}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0066cc" />
            <Text style={styles.loadingText}>Fetching weather data...</Text>
          </View>
        ) : (
          <>
            <LinearGradient
              colors={["#0066cc", "#00a8ff"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.mainCard}
            >
              <View style={styles.locationRow}>
                <MaterialCommunityIcons
                  name="map-marker"
                  size={24}
                  color="#fff"
                />
                <Text style={styles.cityName}>{city}</Text>
              </View>
              <View style={styles.tempSection}>
                <MaterialCommunityIcons name="cloud" size={100} color="#fff" />
                <Text style={styles.tempValue}>
                  {weather?.temperature ?? "--"}°C
                </Text>
              </View>
              <Text style={styles.weatherDesc}>Partly Cloudy</Text>
            </LinearGradient>

            <View style={styles.detailsSection}>
              <Text style={styles.sectionTitle}>Today&apos;s Details</Text>
              <View style={styles.detailsGrid}>
                <View style={styles.detailCard}>
                  <MaterialCommunityIcons
                    name="weather-windy"
                    size={32}
                    color="#0066cc"
                  />
                  <Text style={styles.detailLabel}>Wind Speed</Text>
                  <Text style={styles.detailValue}>
                    {weather?.windspeed ?? "--"} km/h
                  </Text>
                </View>
                <View style={styles.detailCard}>
                  <MaterialCommunityIcons
                    name="water-percent"
                    size={32}
                    color="#0066cc"
                  />
                  <Text style={styles.detailLabel}>Humidity</Text>
                  <Text style={styles.detailValue}>65%</Text>
                </View>
                <View style={styles.detailCard}>
                  <MaterialCommunityIcons
                    name="eye"
                    size={32}
                    color="#0066cc"
                  />
                  <Text style={styles.detailLabel}>Visibility</Text>
                  <Text style={styles.detailValue}>10 km</Text>
                </View>
                <View style={styles.detailCard}>
                  <MaterialCommunityIcons
                    name="gauge"
                    size={32}
                    color="#0066cc"
                  />
                  <Text style={styles.detailLabel}>Pressure</Text>
                  <Text style={styles.detailValue}>1013 mb</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity onPress={onRefresh} style={styles.refreshButton}>
              <MaterialCommunityIcons name="refresh" size={24} color="#fff" />
              <Text style={styles.refreshText}>Refresh</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      <Modal visible={showProfileModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowProfileModal(false)}
            >
              <MaterialCommunityIcons name="close" size={28} color="#333" />
            </TouchableOpacity>

            <LinearGradient
              colors={["#0066cc", "#0047a3"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.modalProfileHeader}
            >
              <View style={styles.modalAvatar}>
                <Text style={styles.modalAvatarText}>
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </Text>
              </View>
              <Text style={styles.modalName}>{user?.name || "User"}</Text>
              <Text style={styles.modalEmail}>
                {user?.email || "user@example.com"}
              </Text>
            </LinearGradient>

            <View style={styles.modalBody}>
              <View style={styles.infoSection}>
                <Text style={styles.infoLabel}>Full Name</Text>
                <Text style={styles.infoValue}>{user?.name || "Not set"}</Text>
              </View>

              <View style={styles.infoSection}>
                <Text style={styles.infoLabel}>Email Address</Text>
                <Text style={styles.infoValue}>{user?.email || "Not set"}</Text>
              </View>

              <View style={styles.infoSection}>
                <Text style={styles.infoLabel}>Member Since</Text>
                <Text style={styles.infoValue}>Feb 2024</Text>
              </View>

              <TouchableOpacity
                style={styles.editButton}
                onPress={() => {
                  setShowProfileModal(false);
                  router.push("./profile");
                }}
              >
                <MaterialCommunityIcons name="pencil" size={20} color="#fff" />
                <Text style={styles.editButtonText}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  headerWrapper: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  profileIcon: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#0066cc",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#fff",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 12,
    color: "#999",
    fontWeight: "500",
  },
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 400,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  mainCard: {
    borderRadius: 20,
    padding: 30,
    marginBottom: 24,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 8,
  },
  cityName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
  tempSection: {
    alignItems: "center",
    marginVertical: 16,
  },
  tempValue: {
    fontSize: 56,
    fontWeight: "800",
    color: "#fff",
    marginTop: 12,
    letterSpacing: -1,
  },
  weatherDesc: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    fontWeight: "600",
  },
  detailsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 16,
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },
  detailCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  detailLabel: {
    fontSize: 12,
    color: "#999",
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginTop: 4,
  },
  refreshButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#0066cc",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignSelf: "center",
    elevation: 4,
  },
  refreshText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "80%",
    paddingTop: 20,
  },
  closeButton: {
    alignSelf: "flex-end",
    padding: 16,
    marginTop: -16,
  },
  modalProfileHeader: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.4)",
  },
  modalAvatarText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
  },
  modalName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  modalEmail: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    fontWeight: "500",
  },
  modalBody: {
    padding: 24,
  },
  infoSection: {
    marginBottom: 20,
  },
  infoLabel: {
    fontSize: 12,
    color: "#999",
    fontWeight: "600",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  editButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#0066cc",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 24,
    elevation: 3,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
