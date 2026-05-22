import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ORDERS = [
  {
    id: "1",
    status: "pending",
    carrier: "John D.",
    store: "Walmart",
    date: "Saturday 2–4 PM",
    items: "Whole milk, Eggs, Bread, Bananas",
    avatar: "J",
  },
  {
    id: "2",
    status: "shopping",
    carrier: "Sarah M.",
    store: "Costco",
    date: "Sunday 10–12 PM",
    items: "Chicken breast, Rice, Olive oil",
    avatar: "S",
  },
  {
    id: "3",
    status: "delivered",
    carrier: "Mike R.",
    store: "Trader Joes",
    date: "Last Saturday",
    items: "Pasta, Tomato sauce, Cheese",
    avatar: "M",
  },
  {
    id: "4",
    status: "confirmed",
    carrier: "Lisa K.",
    store: "Target",
    date: "Last Monday",
    items: "Shampoo, Soap, Toothpaste",
    avatar: "L",
  },
];

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    emoji: "🟡",
    color: "#F4A124",
    bg: "#FEF3E2",
    description: "Waiting for carrier to accept",
  },
  shopping: {
    label: "Shopping",
    emoji: "🛒",
    color: "#278BF5",
    bg: "#E8F4FF",
    description: "Carrier is shopping for you!",
  },
  delivered: {
    label: "Delivered",
    emoji: "🚪",
    color: "#9B59B6",
    bg: "#F5EEF8",
    description: "Items at your door — please confirm!",
  },
  confirmed: {
    label: "Completed",
    emoji: "✅",
    color: "#2ECC71",
    bg: "#E8F8EF",
    description: "Order completed successfully",
  },
};

export default function MyOrders() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📦 My Orders</Text>
        <Text style={styles.headerSubtitle}>Track your requests</Text>
      </View>

      {/* Orders List */}
      <ScrollView
        style={styles.list}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {ORDERS.map((order) => {
          const status = STATUS_CONFIG[order.status];
          return (
            <TouchableOpacity key={order.id} style={styles.card}>
              {/* Status Banner */}
              <View
                style={[styles.statusBanner, { backgroundColor: status.bg }]}
              >
                <Text style={styles.statusEmoji}>{status.emoji}</Text>
                <View style={styles.statusInfo}>
                  <Text style={[styles.statusLabel, { color: status.color }]}>
                    {status.label}
                  </Text>
                  <Text style={styles.statusDesc}>{status.description}</Text>
                </View>
              </View>

              {/* Order Info */}
              <View style={styles.orderInfo}>
                <View style={styles.carrierRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{order.avatar}</Text>
                  </View>
                  <View style={styles.carrierDetails}>
                    <Text style={styles.carrierName}>{order.carrier}</Text>
                    <Text style={styles.storeName}>
                      🏪 {order.store} • {order.date}
                    </Text>
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </View>

                <View style={styles.itemsContainer}>
                  <Text style={styles.itemsLabel}>🛍️ Items:</Text>
                  <Text style={styles.itemsText} numberOfLines={2}>
                    {order.items}
                  </Text>
                </View>

                {order.status === "delivered" && (
                  <TouchableOpacity style={styles.confirmButton}>
                    <Text style={styles.confirmButtonText}>
                      ✅ Confirm Delivery
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Bottom Tab Bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/feed")}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/post-trip")}
        >
          <Text style={styles.tabIcon}>➕</Text>
          <Text style={styles.tabLabel}>Post Trip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>📦</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>
            My Orders
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/user-profile")}
        >
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FF",
  },
  header: {
    backgroundColor: "#278BF5",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#D5EEF5",
    marginTop: 2,
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statusBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 10,
  },
  statusEmoji: {
    fontSize: 24,
  },
  statusInfo: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: "700",
  },
  statusDesc: {
    fontSize: 12,
    color: "#888888",
    marginTop: 2,
  },
  orderInfo: {
    padding: 14,
  },
  carrierRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#278BF5",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  carrierDetails: {
    flex: 1,
  },
  carrierName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  storeName: {
    fontSize: 13,
    color: "#888888",
  },
  arrow: {
    fontSize: 22,
    color: "#CCCCCC",
  },
  itemsContainer: {
    backgroundColor: "#F8F9FF",
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
    gap: 6,
  },
  itemsLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555555",
  },
  itemsText: {
    fontSize: 13,
    color: "#888888",
    flex: 1,
    lineHeight: 18,
  },
  confirmButton: {
    backgroundColor: "#2ECC71",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 12,
  },
  confirmButtonText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  tabIcon: {
    fontSize: 22,
  },
  tabLabel: {
    fontSize: 11,
    color: "#AAAAAA",
    fontWeight: "500",
  },
  tabLabelActive: {
    color: "#278BF5",
  },
});
