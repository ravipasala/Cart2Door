import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Order() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [shoppingList, setShoppingList] = useState("");
  const [address, setAddress] = useState("123 Main St, 90210");

  const handleOrder = () => {
    if (!shoppingList) {
      Alert.alert("Missing Info", "Please enter your shopping list!");
      return;
    }
    if (!address) {
      Alert.alert("Missing Info", "Please enter your delivery address!");
      return;
    }
    Alert.alert(
      "Request Sent! 🎉",
      "Your request has been sent to John.\nHe will confirm shortly!",
      [{ text: "OK", onPress: () => router.push("/feed") }],
    );
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="light" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Place Order</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Carrier Info Card */}
      <View style={styles.carrierCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>J</Text>
        </View>
        <View style={styles.carrierDetails}>
          <Text style={styles.carrierName}>John D.</Text>
          <Text style={styles.carrierStats}>⭐ 4.8 • 24 trips completed</Text>
          <Text style={styles.carrierStats}>🏪 Walmart • Saturday 2–4 PM</Text>
        </View>
        <Text style={styles.verifiedBadge}>✓ Verified</Text>
      </View>

      <View style={styles.content}>
        {/* Shopping List */}
        <Text style={styles.label}>🛍️ Your Shopping List</Text>
        <Text style={styles.hint}>Be specific — brand, size, quantity</Text>
        <TextInput
          style={styles.listInput}
          placeholder={
            "Example:\n• 2x Whole milk (1 gallon)\n• Eggs (dozen)\n• Bread (white, sliced)\n• Bananas (1 bunch)"
          }
          placeholderTextColor="#AAAAAA"
          value={shoppingList}
          onChangeText={setShoppingList}
          multiline
          textAlignVertical="top"
        />

        {/* Delivery Address */}
        <Text style={styles.label}>📍 Delivery Address</Text>
        <Text style={styles.hint}>Where should John drop off your items?</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholder="Enter delivery address"
          placeholderTextColor="#AAAAAA"
        />

        {/* Send Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleOrder}>
          <Text style={styles.sendButtonText}>Send Request to John 🚀</Text>
        </TouchableOpacity>

        {/* Security note */}
        <Text style={styles.securityNote}>
          🔒 Your phone number is never shared.{"\n"}
          You can cancel before John starts shopping.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FF",
  },
  topBar: {
    backgroundColor: "#278BF5",
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
    width: 60,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  carrierCard: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#278BF5",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  carrierDetails: {
    flex: 1,
    gap: 4,
  },
  carrierName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A1A",
  },
  carrierStats: {
    fontSize: 13,
    color: "#888888",
  },
  verifiedBadge: {
    fontSize: 11,
    color: "#278BF5",
    backgroundColor: "#E8F4FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
    marginTop: 20,
    marginBottom: 6,
  },
  hint: {
    fontSize: 13,
    color: "#888888",
    marginBottom: 10,
  },
  listInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    color: "#333333",
    height: 180,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    lineHeight: 24,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#333333",
  },
  noteCard: {
    backgroundColor: "#F0F7FF",
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#D0E8FF",
  },
  noteText: {
    fontSize: 13,
    color: "#278BF5",
    lineHeight: 20,
  },
  sendButton: {
    backgroundColor: "#2ECC71",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#2ECC71",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  sendButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  securityNote: {
    fontSize: 12,
    color: "#AAAAAA",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 16,
  },
});
