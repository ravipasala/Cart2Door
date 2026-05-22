import {
  StyleSheet, Text, View, TouchableOpacity,
  TextInput, ScrollView, Modal, FlatList
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COUNTRY_CODES, validatePhone } from '../lib/validators';
import { TEST_CREDENTIALS } from './data/testUsers';

export default function Signup() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { roleHint } = useLocalSearchParams();
  const [phone, setPhone] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCountries = COUNTRY_CODES.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.includes(searchQuery)
  );

  const handlePhoneChange = (text: string) => {
    const digits = text.replace(/\D/g, '');
    setPhone(digits);
    if (digits.length > 0) {
      const error = validatePhone(digits);
      setPhoneError(error || '');
    } else {
      setPhoneError('');
    }
  };

  const handleSendOTP = () => {
    const error = validatePhone(phone);
    if (error) {
      setPhoneError(error);
      return;
    }
    router.push({
      pathname: '/otp',
      params: { roleHint }
    });
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}>
      <StatusBar style="dark" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to</Text>
        <Text style={styles.brand}>Cart2Door</Text>
        <Text style={styles.subtitle}>
          Enter your phone number{"\n"}to get started
        </Text>
        {roleHint ? (
          <View style={styles.roleHintBadge}>
            <Text style={styles.roleHintText}>
              {roleHint === 'shopper' ? '🚪 Signing up as Carrier' : '🛒 Signing up as Requester'}
            </Text>
          </View>
        ) : null}
      </View>

      {/* Phone Input */}
      <View style={styles.inputContainer}>
        <View style={[styles.phoneRow, phoneError ? styles.inputError : null]}>
          <TouchableOpacity
            style={styles.countryCode}
            onPress={() => setShowCountryPicker(true)}>
            <Text style={styles.flag}>{selectedCountry.flag}</Text>
            <Text style={styles.code}>{selectedCountry.code}</Text>
            <Text style={styles.dropdownArrow}>▾</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Phone number"
            placeholderTextColor="#AAAAAA"
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={handlePhoneChange}
          />

          {phone.length === 10 && !phoneError && (
            <Text style={styles.validIcon}>✅</Text>
          )}
        </View>

        {phoneError ? (
          <Text style={styles.errorText}>⚠️ {phoneError}</Text>
        ) : phone.length > 0 && phone.length < 10 ? (
          <Text style={styles.hintText}>{10 - phone.length} more digits needed</Text>
        ) : null}
      </View>

      {/* Button */}
      <TouchableOpacity
        style={[styles.button, phone.length !== 10 && styles.buttonDisabled]}
        onPress={handleSendOTP}
        disabled={phone.length !== 10}>
        <Text style={styles.buttonText}>Send Verification Code</Text>
      </TouchableOpacity>

      {/* Note */}
      <Text style={styles.note}>
        We'll send a one-time verification code to{"\n"}
        {selectedCountry.code} {phone || 'your number'}.{"\n"}
        Your number is never shared with anyone.
      </Text>

      {/* Test Users */}
      <View style={styles.testSection}>
        <Text style={styles.testTitle}>🧪 Test Accounts</Text>
        <Text style={styles.testSubtitle}>Tap any account to login instantly</Text>
        {TEST_CREDENTIALS.map((user, index) => (
          <TouchableOpacity
            key={index}
            style={styles.testUserCard}
            onPress={() => {
              setPhone(user.phone);
              router.push({
                pathname: '/otp',
                params: { roleHint }
              });
            }}>
            <View style={styles.testAvatar}>
              <Text style={styles.testAvatarText}>{user.name.charAt(0)}</Text>
            </View>
            <View style={styles.testUserInfo}>
              <Text style={styles.testUserName}>{user.name}</Text>
              <Text style={styles.testUserPhone}>📱 {user.phone}</Text>
              <Text style={styles.testUserOtp}>🔑 OTP: 123456</Text>
            </View>
            <Text style={styles.testArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Country Code Modal */}
      <Modal
        visible={showCountryPicker}
        animationType="slide"
        presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Country</Text>
            <TouchableOpacity onPress={() => setShowCountryPicker(false)}>
              <Text style={styles.modalClose}>✕ Close</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="🔍 Search country..."
              placeholderTextColor="#AAAAAA"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <FlatList
            data={filteredCountries}
            keyExtractor={(item, index) => `${item.country}-${index}`}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.countryItem,
                  selectedCountry.country === item.country && styles.countryItemSelected
                ]}
                onPress={() => {
                  setSelectedCountry(item);
                  setShowCountryPicker(false);
                  setSearchQuery('');
                }}>
                <Text style={styles.countryFlag}>{item.flag}</Text>
                <Text style={styles.countryName}>{item.name}</Text>
                <Text style={styles.countryCodeText}>{item.code}</Text>
                {selectedCountry.country === item.country && (
                  <Text style={styles.selectedCheck}>✓</Text>
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 30,
  },
  topBar: {
    backgroundColor: '#278BF5',
    marginHorizontal: -30,
    paddingHorizontal: 30,
    paddingVertical: 14,
    marginBottom: 30,
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    color: '#888888',
    marginBottom: 4,
  },
  brand: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#278BF5',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#555555',
    lineHeight: 24,
    marginBottom: 12,
  },
  roleHintBadge: {
    backgroundColor: '#F0F7FF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#278BF5',
  },
  roleHintText: {
    fontSize: 13,
    color: '#278BF5',
    fontWeight: '600',
  },
  inputContainer: {
    marginBottom: 20,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#278BF5',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  inputError: {
    borderColor: '#E74C3C',
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRightWidth: 1,
    borderRightColor: '#CCCCCC',
    paddingRight: 12,
  },
  flag: {
    fontSize: 22,
  },
  code: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#888888',
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#333333',
    letterSpacing: 1,
  },
  validIcon: {
    fontSize: 18,
  },
  errorText: {
    fontSize: 13,
    color: '#E74C3C',
    marginTop: 6,
    marginLeft: 4,
  },
  hintText: {
    fontSize: 13,
    color: '#F4A124',
    marginTop: 6,
    marginLeft: 4,
  },
  button: {
    backgroundColor: '#278BF5',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#278BF5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: '#AAAAAA',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  note: {
    fontSize: 13,
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  testSection: {
    backgroundColor: '#F8F9FF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#E0E8FF',
  },
  testTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#278BF5',
    marginBottom: 4,
  },
  testSubtitle: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 16,
  },
  testUserCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  testAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#278BF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  testAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  testUserInfo: {
    flex: 1,
    gap: 2,
  },
  testUserName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  testUserPhone: {
    fontSize: 12,
    color: '#888888',
  },
  testUserOtp: {
    fontSize: 12,
    color: '#2ECC71',
    fontWeight: '500',
  },
  testArrow: {
    fontSize: 20,
    color: '#CCCCCC',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  modalClose: {
    fontSize: 16,
    color: '#E74C3C',
    fontWeight: '500',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333333',
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    gap: 12,
  },
  countryItemSelected: {
    backgroundColor: '#F0F7FF',
  },
  countryFlag: {
    fontSize: 24,
  },
  countryName: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
  },
  countryCodeText: {
    fontSize: 15,
    color: '#888888',
    fontWeight: '500',
  },
  selectedCheck: {
    fontSize: 18,
    color: '#278BF5',
    fontWeight: 'bold',
  },
});