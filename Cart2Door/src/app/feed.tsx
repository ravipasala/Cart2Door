import {
  StyleSheet, Text, View, TouchableOpacity,
  ScrollView, TextInput, Alert
} from 'react-native';
import { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useFocusEffect } from 'expo-router';
import { getUserRole } from '../lib/userStore';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const INITIAL_TRIPS = [
  {
    id: '1',
    name: 'John D.',
    rating: 4.8,
    trips: 24,
    store: 'Walmart',
    date: 'Saturday',
    time: '2:00 PM – 4:00 PM',
    verified: true,
  },
  {
    id: '2',
    name: 'Sarah M.',
    rating: 5.0,
    trips: 42,
    store: 'Costco',
    date: 'Sunday',
    time: '10:00 AM – 12:00 PM',
    verified: true,
  },
  {
    id: '3',
    name: 'Mike R.',
    rating: 4.6,
    trips: 11,
    store: 'Trader Joes',
    date: 'Saturday',
    time: '9:00 AM – 11:00 AM',
    verified: false,
  },
  {
    id: '4',
    name: 'Lisa K.',
    rating: 4.9,
    trips: 33,
    store: 'Target',
    date: 'Monday',
    time: '5:00 PM – 7:00 PM',
    verified: true,
  },
];

export let TRIPS_STORE = [...INITIAL_TRIPS];

export const addTrip = (trip) => {
  TRIPS_STORE = [trip, ...TRIPS_STORE];
};

const OPEN_REQUESTS = [
  {
    id: 'r1',
    name: 'Alex P.',
    avatar: 'A',
    rating: 4.7,
    items: 'Whole milk, Eggs, Bread, Bananas',
    store: 'Any store',
    deadline: 'Today',
    status: 'open',
    time: '10 mins ago',
  },
  {
    id: 'r2',
    name: 'Emma R.',
    avatar: 'E',
    rating: 4.9,
    items: 'Chicken breast, Brown rice, Olive oil',
    store: 'Costco',
    deadline: 'Tomorrow',
    status: 'pending',
    time: '25 mins ago',
  },
  {
    id: 'r3',
    name: 'David K.',
    avatar: 'D',
    rating: 4.5,
    items: 'Shampoo, Soap, Toothpaste',
    store: 'Target',
    deadline: 'This week',
    status: 'open',
    time: '1 hour ago',
  },
];

export default function Feed() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const USER_ROLE = getUserRole();

  const [trips, setTrips] = useState([...TRIPS_STORE]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState(
    USER_ROLE === 'shopper' ? 'requests' : 'trips'
  );
  const [requests, setRequests] = useState([...OPEN_REQUESTS]);

  useFocusEffect(
    useCallback(() => {
      setTrips([...TRIPS_STORE]);
    }, [])
  );

  const handleClaimRequest = (req) => {
    if (req.status === 'pending') {
      Alert.alert(
        'Request Locked 🔒',
        'Another shopper has claimed this request and is waiting for confirmation. Check back soon!',
        [{ text: 'OK' }]
      );
      return;
    }
    Alert.alert(
      'Claim This Request?',
      `You are about to claim ${req.name.split(' ')[0]}'s request.\n\nItems: ${req.items}\n\nThis request will lock for 15 minutes while ${req.name.split(' ')[0]} reviews your profile and confirms.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Claim It ✅',
          onPress: () => {
            setRequests(prev =>
              prev.map(r => r.id === req.id ? { ...r, status: 'pending' } : r)
            );
            Alert.alert(
              'Request Claimed! 🔒',
              `${req.name.split(' ')[0]} has been notified!\n\nYou have 15 minutes while they review your profile.\n\nYou'll get a notification when they confirm.`,
              [{ text: 'OK' }]
            );
          }
        },
      ]
    );
  };

  const filteredTrips = trips.filter(trip =>
    trip.store.toLowerCase().includes(search.toLowerCase()) ||
    trip.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredRequests = requests.filter(req =>
    req.items.toLowerCase().includes(search.toLowerCase()) ||
    req.store.toLowerCase().includes(search.toLowerCase()) ||
    req.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.push('/')}>
          <Text style={styles.homeButtonText}>← Home</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>🛒 Cart2Door</Text>
          <Text style={styles.headerSubtitle}>
            {USER_ROLE === 'requester' ? 'Find a shopper near you' :
             USER_ROLE === 'shopper' ? 'Open requests near you' :
             'Trips & requests near you'}
          </Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.push('/user-profile')}>
            <Text style={styles.iconText}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  Search by store or name..."
          placeholderTextColor="#AAAAAA"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Tab Toggle — only for 'both' role */}
      {USER_ROLE === 'both' && (
        <View style={styles.tabToggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, activeTab === 'trips' && styles.toggleBtnActive]}
            onPress={() => setActiveTab('trips')}>
            <Text style={[styles.toggleText, activeTab === 'trips' && styles.toggleTextActive]}>
              🚶 Shopper Trips ({trips.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, activeTab === 'requests' && styles.toggleBtnActive]}
            onPress={() => setActiveTab('requests')}>
            <Text style={[styles.toggleText, activeTab === 'requests' && styles.toggleTextActive]}>
              🛍️ Open Requests ({requests.filter(r => r.status === 'open').length})
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Role based header */}
      {USER_ROLE !== 'both' && (
        <View style={styles.roleHeader}>
          <Text style={styles.roleHeaderText}>
            {USER_ROLE === 'requester'
              ? '🚶 Shoppers going to stores near you'
              : '🛍️ Open requests near you'}
          </Text>
          <TouchableOpacity
            style={styles.postBtn}
            onPress={() => router.push(
              USER_ROLE === 'requester' ? '/post-request' : '/post-trip'
            )}>
            <Text style={styles.postBtnText}>
              {USER_ROLE === 'requester' ? '+ Post Request' : '+ Post Trip'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Content */}
      <ScrollView
        style={styles.list}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}>

        {/* TRIPS — shown to requester and both */}
        {(USER_ROLE === 'requester' || (USER_ROLE === 'both' && activeTab === 'trips')) && (
          <>
            {filteredTrips.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🏘️</Text>
                <Text style={styles.emptyTitle}>No trips found!</Text>
                <Text style={styles.emptyText}>
                  No shoppers have posted trips{"\n"}in your area yet.
                </Text>
              </View>
            ) : (
              filteredTrips.map((trip) => (
                <View key={trip.id} style={styles.tripCard}>
                  <View style={styles.cardHeader}>
                    <View style={styles.carrierInfo}>
                      <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{trip.name.charAt(0)}</Text>
                      </View>
                      <View>
                        <View style={styles.nameRow}>
                          <Text style={styles.carrierName}>{trip.name}</Text>
                          {trip.verified && (
                            <Text style={styles.verifiedBadge}>✓ Verified</Text>
                          )}
                        </View>
                        <Text style={styles.carrierStats}>
                          ⭐ {trip.rating} • {trip.trips} trips
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.cardDetails}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>🏪</Text>
                      <Text style={styles.detailText}>{trip.store}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>🚶</Text>
                      <Text style={styles.detailText}>
                        {trip.name.split(' ')[0]} is going on {trip.date}!
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>🕐</Text>
                      <Text style={styles.detailText}>{trip.time}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.requestButton}
                    onPress={() => router.push('/order')}>
                    <Text style={styles.requestButtonText}>
                      Request {trip.name.split(' ')[0]} →
                    </Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </>
        )}

        {/* REQUESTS — shown to shopper and both */}
        {(USER_ROLE === 'shopper' || (USER_ROLE === 'both' && activeTab === 'requests')) && (
          <>
            <View style={styles.requestsHeader}>
              <Text style={styles.requestsHeaderText}>
                💡 See an open request you can fulfill? Claim it before heading to the store!
              </Text>
            </View>

            {filteredRequests.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>📭</Text>
                <Text style={styles.emptyTitle}>No open requests!</Text>
                <Text style={styles.emptyText}>
                  No one has posted requests{"\n"}in your area yet.
                </Text>
              </View>
            ) : (
              filteredRequests.map((req) => (
                <View key={req.id} style={[
                  styles.requestCard,
                  req.status === 'pending' && styles.requestCardPending
                ]}>
                  {req.status === 'pending' && (
                    <View style={styles.pendingBanner}>
                      <Text style={styles.pendingBannerText}>
                        🔒 Locked — awaiting confirmation (15 min)
                      </Text>
                    </View>
                  )}
                  <View style={styles.cardHeader}>
                    <View style={styles.carrierInfo}>
                      <View style={[styles.avatar, styles.requesterAvatar]}>
                        <Text style={styles.avatarText}>{req.avatar}</Text>
                      </View>
                      <View>
                        <View style={styles.nameRow}>
                          <Text style={styles.carrierName}>{req.name}</Text>
                          <Text style={styles.timeAgo}>{req.time}</Text>
                        </View>
                        <Text style={styles.carrierStats}>⭐ {req.rating} rating</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.cardDetails}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>🛍️</Text>
                      <Text style={styles.detailText} numberOfLines={2}>{req.items}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>🏪</Text>
                      <Text style={styles.detailText}>{req.store}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>⏰</Text>
                      <Text style={styles.detailText}>Needed: {req.deadline}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.claimButton,
                      req.status === 'pending' && styles.claimButtonDisabled
                    ]}
                    onPress={() => handleClaimRequest(req)}>
                    <Text style={styles.claimButtonText}>
                      {req.status === 'pending'
                        ? '🔒 Locked — Pending Confirmation'
                        : '✋ I can get this!'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))
            )}

            {/* Post Trip button for shoppers */}
            <TouchableOpacity
              style={styles.postRequestBtn}
              onPress={() => router.push('/post-trip')}>
              <Text style={styles.postRequestBtnText}>
                + Post Your Own Trip
              </Text>
            </TouchableOpacity>
          </>
        )}

      </ScrollView>

      {/* Bottom Tab Bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => USER_ROLE === 'shopper'
            ? router.push('/post-trip')
            : router.push('/post-request')}>
          <Text style={styles.tabIcon}>➕</Text>
          <Text style={styles.tabLabel}>
            {USER_ROLE === 'shopper' ? 'Post Trip' : 'Post Request'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push('/my-orders')}>
          <Text style={styles.tabIcon}>📦</Text>
          <Text style={styles.tabLabel}>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push('/user-profile')}>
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
    backgroundColor: '#F5F8FF',
  },
  header: {
    backgroundColor: '#278BF5',
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  homeButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  homeButtonText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#D5EEF5',
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 6,
  },
  iconButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 16,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333333',
  },
  tabToggle: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  toggleBtnActive: {
    backgroundColor: '#278BF5',
    borderColor: '#278BF5',
  },
  toggleText: {
    fontSize: 12,
    color: '#555555',
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  roleHeaderText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
  },
  postBtn: {
    backgroundColor: '#278BF5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  postBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 24,
  },
  tripCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#278BF5',
  },
  requestCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#2ECC71',
    overflow: 'hidden',
  },
  requestCardPending: {
    borderLeftColor: '#F4A124',
    opacity: 0.85,
  },
  pendingBanner: {
    backgroundColor: '#FEF3E2',
    marginHorizontal: -16,
    marginTop: -16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 12,
  },
  pendingBannerText: {
    fontSize: 13,
    color: '#F4A124',
    fontWeight: '600',
  },
  requestsHeader: {
    backgroundColor: '#E8F4FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#278BF5',
  },
  requestsHeaderText: {
    fontSize: 13,
    color: '#278BF5',
    lineHeight: 20,
  },
  cardHeader: {
    marginBottom: 12,
  },
  carrierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#278BF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  requesterAvatar: {
    backgroundColor: '#2ECC71',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  carrierName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  timeAgo: {
    fontSize: 11,
    color: '#AAAAAA',
  },
  verifiedBadge: {
    fontSize: 11,
    color: '#278BF5',
    backgroundColor: '#E8F4FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    fontWeight: '600',
  },
  carrierStats: {
    fontSize: 13,
    color: '#888888',
  },
  cardDetails: {
    backgroundColor: '#F8F9FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailIcon: {
    fontSize: 15,
    width: 22,
  },
  detailText: {
    fontSize: 14,
    color: '#444444',
    flex: 1,
  },
  requestButton: {
    backgroundColor: '#278BF5',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  requestButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  claimButton: {
    backgroundColor: '#2ECC71',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  claimButtonDisabled: {
    backgroundColor: '#F4A124',
  },
  claimButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  postRequestBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 2,
    borderColor: '#278BF5',
    borderStyle: 'dashed',
  },
  postRequestBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#278BF5',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  tabIcon: {
    fontSize: 22,
  },
  tabLabel: {
    fontSize: 11,
    color: '#AAAAAA',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#278BF5',
  },
});