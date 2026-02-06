import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  error?: string;
} & React.ComponentProps<typeof TextInput>;

export default function AppInput({ icon, error, ...props }: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View>
      <View style={[styles.inputBox, focused && styles.inputBoxFocused]}>
        <Ionicons name={icon} size={20} color={focused ? "#0066cc" : "#999"} />
        <TextInput
          style={styles.input}
          placeholderTextColor="#bbb"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 14,
    backgroundColor: "#f8f9fa",
    height: 50,
  },
  inputBoxFocused: {
    borderColor: "#0066cc",
    backgroundColor: "#f0f4ff",
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  error: {
    color: "#e53935",
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
    fontWeight: "500",
  },
});
