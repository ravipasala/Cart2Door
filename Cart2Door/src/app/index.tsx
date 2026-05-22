import { useRouter } from "expo-router";
import { setUserRole } from '../lib/userStore';
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 20 }]}>
      <StatusBar style="light" />

      {/* Logo Area */}
      <View style={styles.logoContainer}>
        <View style={styles.logoEmojiRow}>
          <Text style={styles.logoEmoji}>🛒</Text>
          <Text style={styles.logoEmoji}>🛍️</Text>
          <Text style={styles.arrowEmoji}>→</Text>
          <Text style={styles.logoEmoji}>🏡</Text>
        </View>
        <Text style={styles.appName}>
          <Text style={{color: '#FFE033'}}>Cart</Text>
          <Text style={{color: '#FFFFFF'}}>2</Text>
          <Text style={{color: '#FFE033'}}>DoorApp</Text>
        </Text>
        <Text style={styles.tagline}>
          Get groceries delivered by{"\n"}a neighbor already going to the store!
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => {
            setUserRole('requester');
            router.push('/signup');
          }}>
          <Text style={styles.buttonPrimaryText}>🛒 I need groceries</Text>
          <Text style={styles.buttonSubText}>Find a carrier in my area</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => {
            setUserRole('shopper');
            router.push('/signup');
          }}>
          <Text style={styles.buttonSecondaryText}>🚪 I can carry</Text>
          <Text style={styles.buttonSubTextDark}>Earn by helping neighbors</Text>
        </TouchableOpacity>
      </View>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Sign In */}
      <TouchableOpacity
        style={styles.signInButton}
        onPress={() => router.push("/signin")}>
        <Text style={styles.signInText}>Already have an account? </Text>
        <Text style={styles.signInLink}>Sign In</Text>
      </TouchableOpacity>

      {/* Test Button */}
      <TouchableOpacity
        style={styles.testButton}
        onPress={() => router.push("/feed")}>
        <Text style={styles.testButtonText}>🧪 Skip to Feed (Testing)</Text>
      </TouchableOpacity>

      {/* Bottom */}
      <Text style={styles.domain}>cart2doorapp.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#278BF5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
    marginTop: 60,
  },
  logoEmojiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 6,
  },
  logoEmoji: {
    fontSize: 52,
  },
  arrowEmoji: {
    fontSize: 36,
    color: '#F4A124',
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12,
  },
  tagline: {
    fontSize: 16,
    color: "#D5EEF5",
    textAlign: "center",
    lineHeight: 26,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    width: "100%",
    gap: 14,
    marginBottom: 30,
  },
  buttonPrimary: {
    backgroundColor: "#35D615",
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  buttonPrimaryText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  buttonSubText: {
    fontSize: 13,
    color: "#FFFFFF",
  },
  buttonSecondary: {
    backgroundColor: "#F4A124",
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  buttonSecondaryText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  buttonSubTextDark: {
    fontSize: 13,
    color: "#FFFFFF",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  dividerText: {
    color: "#FFFFFF",
    paddingHorizontal: 12,
    fontSize: 13,
    fontWeight: "500",
  },
  signInButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  signInText: {
    fontSize: 15,
    color: "#D5EEF5",
  },
  signInLink: {
    fontSize: 15,
    color: "#FFFFFF",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  testButton: {
    position: "absolute",
    bottom: 80,
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  testButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "500",
  },
  domain: {
    position: "absolute",
    bottom: 40,
    fontSize: 13,
    color: "#D5EEF5",
    letterSpacing: 1,
  },
});