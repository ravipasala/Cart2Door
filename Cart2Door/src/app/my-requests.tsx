import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const INCOMING_REQUESTS = [
  {
    id: "1",
    requester: "Alex P.",
    avatar: "A",
    store: "Walmart",
    date: "Saturday 2–4 PM",
    items: "Whole milk (1 gallon), Eggs (dozen), White bread, Bananas",
    address: "123 Main St, Beverly Hills",
    status: "pending",
    time: "5 mins ago",
  },
  {
    id: "2",
    requester: "Emma R.",
    avatar: "E",
    store: "Walmart",
    date: "Saturday 2–4 PM",
    items: "Chicken breast (2lbs), Brown rice, Olive oil, Pasta",
    address: "456 Oak Ave, Beverly Hills",
    status: "pending",
    time: "12 mins ago",
  },
  {
    id: "3",
    requester: "David K.",
    avatar: "D",
    store: "Walmart",
    date: "Saturday 2–4 PM",
    items: "Shampoo, Soap, Toothpaste, Toilet paper",
    address: "789 Pine St, Beverly Hills",
    status: "accepted",
    time: "1 hour ago",
  },
];

export default function MyRequests() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleAccept = (id: string, name: string) => {
    Alert.alert(
      "Accept Request ✅",
      `Accept ${name}'s request? They will be notified immediately.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Accept",
          onPress: () =>
            Alert.alert(
              "Accepted! 🎉",
              `${name}'s request has been accepted! Start a chat to coordinate.`,
              [{ text: "OK" }],
            ),
        },
      ],
    );
  };

  const handleDecline = (id: string, name: string) => {
    Alert.alert("Decline Request ❌", `Decline ${name}'s request?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Decline",
        style: "destructive",
        onPress: () => Alert.alert("Declined", "Request has been declined."),
      },
    ]);
  };

  const pendingRequests = INCOMING_REQUESTS.filter(
    (r) => r.status === "pending",
  );
  const acceptedRequests = INCOMING_REQUESTS.filter(
    (r) => r.status === "accepted",
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Incoming Requests</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Pending Requests */}
        {pendingRequests.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                🟡 Pending ({pendingRequests.length})
              </Text>
              <Text style={styles.sectionSubtitle}>
                Accept or decline within 30 mins
              </Text>
            </View>

            {pendingRequests.map((req) => (
              <View key={req.id} style={styles.card}>
                {/* Requester Info */}
                <View style={styles.requesterRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{req.avatar}</Text>
                  </View>
                  <View style={styles.requesterInfo}>
                    <Text style={styles.requesterName}>{req.requester}</Text>
                    <Text style={styles.requestTime}>⏱ {req.time}</Text>
                  </View>
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingBadgeText}>New</Text>
                  </View>
                </View>

                {/* Trip Info */}
                <View style={styles.tripInfo}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoIcon}>🏪</Text>
                    <Text style={styles.infoText}>
                      {req.store} • {req.date}
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoIcon}>📍</Text>
                    <Text style={styles.infoText}>{req.address}</Text>
                  </View>
                </View>

                {/* Shopping List */}
                <View style={styles.shoppingList}>
                  <Text style={styles.shoppingTitle}>🛍️ Shopping List:</Text>
                  <Text style={styles.shoppingItems}>{req.items}</Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    style={styles.declineButton}
                    onPress={() => handleDecline(req.id, req.requester)}
                  >
                    <Text style={styles.declineButtonText}>✕ Decline</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.acceptButton}
                    onPress={() => handleAccept(req.id, req.requester)}
                  >
                    <Text style={styles.acceptButtonText}>✓ Accept</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {/* Accepted Requests */}
        {acceptedRequests.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                ✅ Accepted ({acceptedRequests.length})
              </Text>
            </View>

            {acceptedRequests.map((req) => (
              <View key={req.id} style={[styles.card, styles.acceptedCard]}>
                <View style={styles.requesterRow}>
                  <View style={[styles.avatar, styles.acceptedAvatar]}>
                    <Text style={styles.avatarText}>{req.avatar}</Text>
                  </View>
                  <View style={styles.requesterInfo}>
                    <Text style={styles.requesterName}>{req.requester}</Text>
                    <Text style={styles.requestTime}>🏪 {req.store}</Text>
                  </View>
                  <View style={styles.acceptedBadge}>
                    <Text style={styles.acceptedBadgeText}>Accepted</Text>
                  </View>
                </View>

                <View style={styles.shoppingList}>
                  <Text style={styles.shoppingTitle}>🛍️ Shopping List:</Text>
                  <Text style={styles.shoppingItems}>{req.items}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📍</Text>
                  <Text style={styles.infoText}>{req.address}</Text>
                </View>

                <TouchableOpacity style={styles.chatButton}>
                  <Text style={styles.chatButtonText}>
                    💬 Chat with {req.requester.split(" ")[0]}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {/* Empty state */}
        {INCOMING_REQUESTS.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>No requests yet!</Text>
            <Text style={styles.emptyText}>
              When neighbors request you,{"\n"}they'll appear here.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Tab Bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/")}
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
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/my-orders")}
        >
          <Text style={styles.tabIcon}>📦</Text>
          <Text style={styles.tabLabel}>My Orders</Text>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: "#888888",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  acceptedCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#2ECC71",
  },
  requesterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#278BF5",
    alignItems: "center",
    justifyContent: "center",
  },
  acceptedAvatar: {
    backgroundColor: "#2ECC71",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  requesterInfo: {
    flex: 1,
  },
  requesterName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  requestTime: {
    fontSize: 13,
    color: "#888888",
  },
  pendingBadge: {
    backgroundColor: "#FEF3E2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  pendingBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#F4A124",
  },
  acceptedBadge: {
    backgroundColor: "#E8F8EF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  acceptedBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2ECC71",
  },
  tripInfo: {
    backgroundColor: "#F8F9FF",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    gap: 6,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  infoIcon: {
    fontSize: 14,
    width: 20,
  },
  infoText: {
    fontSize: 13,
    color: "#555555",
    flex: 1,
  },
  shoppingList: {
    backgroundColor: "#F8F9FF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  shoppingTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555555",
    marginBottom: 6,
  },
  shoppingItems: {
    fontSize: 13,
    color: "#888888",
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
  },
  declineButton: {
    flex: 1,
    backgroundColor: "#FFF0F0",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD0D0",
  },
  declineButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#E74C3C",
  },
  acceptButton: {
    flex: 2,
    backgroundColor: "#2ECC71",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  acceptButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  chatButton: {
    backgroundColor: "#278BF5",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 12,
  },
  chatButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 100,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: "#888888",
    textAlign: "center",
    lineHeight: 24,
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
