import {
  StyleSheet, Text, View, TouchableOpacity,
  TextInput, ScrollView, Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { addTrip } from './feed';

export default function PostTrip() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [store, setStore] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const formatDate = (d: Date) => {
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePost = () => {
    if (!store) {
      Alert.alert('Missing Info', 'Please enter a store name!');
      return;
    }
    const newTrip = {
      id: Date.now().toString(),
      name: 'You',
      rating: 5.0,
      trips: 0,
      store: store,
      date: formatDate(date),
      time: formatTime(date),
      verified: true,
    };
    addTrip(newTrip);
    Alert.alert(
      'Trip Posted! 🎉',
      'Your trip has been posted!\nNeighbors in your area can now request you.',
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
        <Text style={styles.topBarTitle}>Post a Trip</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>

        {/* Store Name */}
        <Text style={styles.label}>🏪 Which store are you visiting?</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter store name e.g. Walmart, Costco..."
          placeholderTextColor="#AAAAAA"
          value={store}
          onChangeText={setStore}
        />

        {/* Date Picker */}
        <Text style={styles.label}>📅 When are you going?</Text>
        <TouchableOpacity
          style={styles.pickerButton}
          onPress={() => setShowDatePicker(true)}>
          <Text style={styles.pickerIcon}>📅</Text>
          <Text style={styles.pickerText}>{formatDate(date)}</Text>
          <Text style={styles.pickerArrow}>›</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="spinner"
            minimumDate={new Date()}
            onChange={(event: any, selectedDate?: Date) => {
              setShowDatePicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}

        {/* Time Picker */}
        <Text style={styles.label}>🕐 What time are you going?</Text>
        <TouchableOpacity
          style={styles.pickerButton}
          onPress={() => setShowTimePicker(true)}>
          <Text style={styles.pickerIcon}>🕐</Text>
          <Text style={styles.pickerText}>{formatTime(date)}</Text>
          <Text style={styles.pickerArrow}>›</Text>
        </TouchableOpacity>

        {showTimePicker && (
          <DateTimePicker
            value={date}
            mode="time"
            display="spinner"
            onChange={(event: any, selectedDate?: Date) => {
              setShowTimePicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}

        {/* Summary */}
        {store !== '' && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>📋 Trip Summary</Text>
            <Text style={styles.summaryText}>
              You are going to{' '}
              <Text style={styles.summaryBold}>{store}</Text>
              {' '}on{' '}
              <Text style={styles.summaryBold}>{formatDate(date)}</Text>
              {' '}at{' '}
              <Text style={styles.summaryBold}>{formatTime(date)}</Text>.
            </Text>
          </View>
        )}

        {/* Notes */}
        <Text style={styles.label}>📝 Notes (optional)</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="E.g. No bulky items please..."
          placeholderTextColor="#AAAAAA"
          value={notes}
          onChangeText={setNotes}
          multiline
          textAlignVertical="top"
        />

        {/* Post Button */}
        <TouchableOpacity
          style={[styles.postButton, !store && styles.postButtonDisabled]}
          onPress={handlePost}
          disabled={!store}>
          <Text style={styles.postButtonText}>Post My Trip 🚀</Text>
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          Neighbors in your zip code will see this trip.{"\n"}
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
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>➕</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Post Trip</Text>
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
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 24,
    marginBottom: 10,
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
  pickerButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#278BF5',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pickerIcon: {
    fontSize: 20,
  },
  pickerText: {
    flex: 1,
    fontSize: 15,
    color: '#278BF5',
    fontWeight: '500',
  },
  pickerArrow: {
    fontSize: 20,
    color: '#278BF5',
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
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 22,
  },
  summaryBold: {
    fontWeight: '700',
    color: '#278BF5',
  },
  notesInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    color: '#333333',
    height: 100,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    lineHeight: 22,
  },
  postButton: {
    backgroundColor: '#F4A124',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#F4A124',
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