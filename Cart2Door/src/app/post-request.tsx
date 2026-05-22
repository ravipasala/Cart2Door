import {
  StyleSheet, Text, View, TouchableOpacity,
  TextInput, ScrollView, Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PostRequest() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState('');
  const [store, setStore] = useState('');
  const [selectedDeadline, setSelectedDeadline] = useState('');

  const DEADLINES = ['ASAP', 'Today', 'Tomorrow', 'This week', 'Flexible'];

  const handlePost = () => {
    if (!items) {
      Alert.alert('Missing Info', 'Please enter the items you need!');
      return;
    }
    if (!selectedDeadline) {
      Alert.alert('Missing Info', 'Please select when you need it!');
      return;
    }
    Alert.alert(
      'Request Posted! 🎉',
      'Shoppers in your area will see your request.\nYou will be notified when someone claims it!',
      [{ text: 'OK', onPress: () => router.push('/feed') }]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Post a Request</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoText}>
            🔒 Once a shopper claims your request, it locks for 15 mins while you review their profile and confirm.
          </Text>
        </View>

        {/* Items */}
        <Text style={styles.label}>🛍️ What do you need?</Text>
        <Text style={styles.hint}>Be specific — brand, size, quantity</Text>
        <TextInput
          style={styles.listInput}
          placeholder={"Example:\n• 2x Whole milk (1 gallon)\n• Eggs (dozen)\n• Bread (white, sliced)"}
          placeholderTextColor="#AAAAAA"
          value={items}
          onChangeText={setItems}
          multiline
          textAlignVertical="top"
        />

        {/* Store */}
        <Text style={styles.label}>🏪 Preferred store</Text>
        <Text style={styles.hint}>Leave blank for any store nearby</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Walmart, Costco, any store..."
          placeholderTextColor="#AAAAAA"
          value={store}
          onChangeText={setStore}
        />

        {/* Deadline */}
        <Text style={styles.label}>⏰ When do you need it?</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}>
          {DEADLINES.map((d) => (
            <TouchableOpacity
              key={d}
              style={[styles.chip, selectedDeadline === d && styles.chipActive]}
              onPress={() => setSelectedDeadline(d)}>
              <Text style={[styles.chipText, selectedDeadline === d && styles.chipTextActive]}>
                {d}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Summary */}
        {items !== '' && selectedDeadline !== '' && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>📋 Request Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Items:</Text>
              <Text style={styles.summaryValue} numberOfLines={2}>{items}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Store:</Text>
              <Text style={styles.summaryValue}>
                {store ? store : 'Any nearby store'}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Needed:</Text>
              <Text style={styles.summaryValue}>{selectedDeadline}</Text>
            </View>
          </View>
        )}

        {/* Post Button */}
        <TouchableOpacity
          style={[styles.postButton, (!items || !selectedDeadline) && styles.postButtonDisabled]}
          onPress={handlePost}
          disabled={!items || !selectedDeadline}>
          <Text style={styles.postButtonText}>Post My Request 🛍️</Text>
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          Your request will be visible to shoppers{"\n"}
          in your zip code only.{"\n"}
          Your phone number is never shared.
        </Text>

      </ScrollView>

      {/* Bottom Tab Bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push('/')}>
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push('/post-trip')}>
          <Text style={styles.tabIcon}>➕</Text>
          <Text style={styles.tabLabel}>Post Trip</Text>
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
  topBar: {
    backgroundColor: '#278BF5',
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
    width: 60,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  infoBanner: {
    backgroundColor: '#E8F4FF',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#278BF5',
    borderLeftWidth: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#278BF5',
    lineHeight: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 24,
    marginBottom: 6,
  },
  hint: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 10,
  },
  listInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    color: '#333333',
    height: 140,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    lineHeight: 24,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#333333',
  },
  chipsContainer: {
    gap: 8,
    paddingBottom: 4,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  chipActive: {
    backgroundColor: '#278BF5',
    borderColor: '#278BF5',
  },
  chipText: {
    fontSize: 14,
    color: '#555555',
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: '#E8F4FF',
    borderRadius: 14,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#278BF5',
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#278BF5',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 13,
    color: '#888888',
    width: 60,
  },
  summaryValue: {
    fontSize: 13,
    color: '#333333',
    flex: 1,
    fontWeight: '500',
  },
  postButton: {
    backgroundColor: '#278BF5',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#278BF5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  postButtonDisabled: {
    backgroundColor: '#AAAAAA',
  },
  postButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  footerNote: {
    fontSize: 12,
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 16,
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