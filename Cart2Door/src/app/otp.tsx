import { useRouter, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function OTP() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { roleHint } = useLocalSearchParams();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join("");
    if (code === "123456") {
      router.push({
        pathname: "/profile",
        params: { roleHint }
      });
    } else {
      Alert.alert(
        "Wrong Code ❌",
        "Please enter the correct verification code.",
        [{ text: "Try Again", style: "cancel" }],
      );
    }
  };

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
        <Text style={styles.emoji}>📱</Text>
        <Text style={styles.title}>Check your phone!</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit verification code{"\n"}
          sent to your phone number
        </Text>
        <Text style={styles.testNote}>(Testing mode: use 123456)</Text>
      </View>

      {/* OTP Boxes */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputs.current[index] = ref)}
            style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
          />
        ))}
      </View>

      {/* Verify Button */}
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify Code</Text>
      </TouchableOpacity>

      {/* Resend */}
      <TouchableOpacity>
        <Text style={styles.resend}>
          Didn't get a code? <Text style={styles.resendLink}>Resend</Text>
        </Text>
      </TouchableOpacity>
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
    alignItems: "center",
    marginBottom: 40,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#888888",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
  testNote: {
    fontSize: 13,
    color: "#278BF5",
    textAlign: "center",
    fontStyle: "italic",
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
  },
  otpBox: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderColor: "#DDDDDD",
    borderRadius: 12,
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A1A",
  },
  otpBoxFilled: {
    borderColor: "#278BF5",
    backgroundColor: "#F0F7FF",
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
  resend: {
    fontSize: 14,
    color: "#888888",
    textAlign: "center",
  },
  resendLink: {
    color: "#278BF5",
    fontWeight: "bold",
  },
});