import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SignIn() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome back!</Text>
        <Text style={styles.brand}>Cart2Door</Text>
        <Text style={styles.subtitle}>
          Enter your phone number{"\n"}to sign in
        </Text>
      </View>

      {/* Phone Input */}
      <View style={styles.inputContainer}>
        <View style={styles.phoneRow}>
          <View style={styles.countryCode}>
            <Text style={styles.flag}>🇺🇸</Text>
            <Text style={styles.code}>+1</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Phone number"
            placeholderTextColor="#AAAAAA"
            keyboardType="phone-pad"
            maxLength={10}
          />
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/otp")}
      >
        <Text style={styles.buttonText}>Send Verification Code</Text>
      </TouchableOpacity>

      {/* Note */}
      <Text style={styles.note}>
        We'll send you a one-time verification code.{"\n"}
        Your number is never shared with anyone.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 30,
  },
  topBar: {
    backgroundColor: "#278BF5",
    marginHorizontal: -30,
    paddingHorizontal: 30,
    paddingVertical: 14,
    marginBottom: 40,
  },
  backText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  header: {
    marginBottom: 50,
  },
  title: {
    fontSize: 22,
    color: "#888888",
    marginBottom: 4,
  },
  brand: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#278BF5",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#555555",
    lineHeight: 24,
  },
  inputContainer: {
    marginBottom: 30,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#278BF5",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRightWidth: 1,
    borderRightColor: "#CCCCCC",
    paddingRight: 12,
  },
  flag: {
    fontSize: 22,
  },
  code: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: "#333333",
    letterSpacing: 1,
  },
  button: {
    backgroundColor: "#278BF5",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#278BF5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  note: {
    fontSize: 13,
    color: "#AAAAAA",
    textAlign: "center",
    lineHeight: 20,
  },
});
