import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
};

export default function Header({ title }: Props) {
  return (
    <LinearGradient
      colors={["#0066cc", "#0047a3"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView>
        <View style={styles.header}>
          <Text style={styles.text}>{title}</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  text: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});
