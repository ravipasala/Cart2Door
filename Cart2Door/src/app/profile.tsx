import {
  StyleSheet, Text, View, TouchableOpacity,
  TextInput, ScrollView, Alert, ActivityIndicator
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { validateEmail, validateZipCode } from '../lib/validators';
import { setUserRole } from '../lib/userStore';

export default function Profile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { roleHint } = useLocalSearchParams();
console.log('Profile loaded with roleHint:', roleHint);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState((roleHint as string) || '');

  const [emailError, setEmailError] = useState('');
  const [zipError, setZipError] = useState('');
  const [firstNameError, setFirstNameError] = useState('');
  const [addressError, setAddressError] = useState('');
  const [emailSuggestions, setEmailSuggestions] = useState<string[]>([]);

  const EMAIL_DOMAINS = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com',
    'icloud.com', 'me.com', 'aol.com', 'protonmail.com',
    'live.com', 'msn.com'
  ];

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (text.length > 3) {
      const error = validateEmail(text);
      setEmailError(error || '');
    } else {
      setEmailError('');
    }
    if (text.includes('@')) {
      const parts = text.split('@');
      const typed = parts[1] || '';
      if (typed.length === 0) {
        setEmailSuggestions(EMAIL_DOMAINS);
      } else {
        const filtered = EMAIL_DOMAINS.filter(d =>
          d.startsWith(typed.toLowerCase())
        );
        setEmailSuggestions(filtered);
      }
    } else {
      setEmailSuggestions([]);
    }
  };

  const handleZipChange = (text: string) => {
    setZipCode(text);
    if (text.length > 3) {
      const error = validateZipCode(text);
      setZipError(error || '');
    } else {
      setZipError('');
    }
  };

  const isFormValid = () => {
    return (
      firstName.length > 0 &&
      email.length > 0 &&
      !emailError &&
      zipCode.length > 0 &&
      !zipError &&
      address.length > 0 &&
      role.length > 0
    );
  };

  const handleContinue = async () => {
    if (!firstName) {
      setFirstNameError('First name is required');
      return;
    }
    const emailErr = validateEmail(email);
    if (emailErr) { setEmailError(emailErr); return; }
    const zipErr = validateZipCode(zipCode);
    if (zipErr) { setZipError(zipErr); return; }
    if (!address) {
      setAddressError('Home address is required');
      return;
    }
    if (!role) {
      Alert.alert('Missing Info', 'Please select your role!');
      return;
    }

    setLoading(true);
    try {
      setUserRole(role);
      Alert.alert(
        'Profile Saved! 🎉',
        `Welcome to Cart2Door, ${firstName}!\n\nYou registered as: ${
          role === 'requester' ? '🛍️ Requester' : '🚶 Shopper'
        }`,
        [{ text: 'Continue', onPress: () => router.push('/feed') }]
      );
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}>
      <StatusBar style="dark" />

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <Text style={styles.emoji}>👤</Text>
        <Text style={styles.title}>Set up your profile</Text>
        <Text style={styles.subtitle}>Tell us a little about yourself</Text>
      </View>

      <View style={styles.form}>

        <Text style={styles.label}>First Name *</Text>
        <TextInput
          style={[styles.input, firstNameError ? styles.inputError : null]}
          placeholder="Enter your first name"
          placeholderTextColor="#AAAAAA"
          value={firstName}
          onChangeText={(t) => { setFirstName(t); setFirstNameError(''); }}
        />
        {firstNameError ? (
          <Text style={styles.errorText}>⚠️ {firstNameError}</Text>
        ) : null}

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your last name"
          placeholderTextColor="#AAAAAA"
          value={lastName}
          onChangeText={setLastName}
        />

        <Text style={styles.label}>Email Address *</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={[
              styles.input,
              emailError ? styles.inputError :
              email.length > 3 && !emailError ? styles.inputValid : null
            ]}
            placeholder="Enter your email address"
            placeholderTextColor="#AAAAAA"
            value={email}
            onChangeText={handleEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {email.length > 3 && !emailError && (
            <Text style={styles.validBadge}>✅</Text>
          )}
        </View>

        {emailSuggestions.length > 0 && (
          <View style={styles.suggestionsContainer}>
            {emailSuggestions.map((domain) => (
              <TouchableOpacity
                key={domain}
                style={styles.suggestionChip}
                onPress={() => {
                  const username = email.split('@')[0];
                  const newEmail = `${username}@${domain}`;
                  setEmail(newEmail);
                  setEmailSuggestions([]);
                  const error = validateEmail(newEmail);
                  setEmailError(error || '');
                }}>
                <Text style={styles.suggestionText}>@{domain}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {emailError ? (
          <Text style={styles.errorText}>⚠️ {emailError}</Text>
        ) : email.length > 3 && !emailError ? (
          <Text style={styles.successText}>✓ Valid email address</Text>
        ) : null}

        <Text style={styles.label}>Zip / Postal Code *</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={[
              styles.input,
              zipError ? styles.inputError :
              zipCode.length > 3 && !zipError ? styles.inputValid : null
            ]}
            placeholder="Enter zip code (e.g. 90210)"
            placeholderTextColor="#AAAAAA"
            value={zipCode}
            onChangeText={handleZipChange}
            autoCapitalize="characters"
          />
          {zipCode.length > 3 && !zipError && (
            <Text style={styles.validBadge}>✅</Text>
          )}
        </View>
        {zipError ? (
          <Text style={styles.errorText}>⚠️ {zipError}</Text>
        ) : zipCode.length > 3 && !zipError ? (
          <Text style={styles.successText}>✓ Valid zip code</Text>
        ) : null}

        <Text style={styles.label}>Home Address *</Text>
        <TextInput
          style={[
            styles.input,
            styles.addressInput,
            addressError ? styles.inputError : null
          ]}
          placeholder="Enter your home address"
          placeholderTextColor="#AAAAAA"
          value={address}
          onChangeText={(t) => { setAddress(t); setAddressError(''); }}
          multiline
        />
        {addressError ? (
          <Text style={styles.errorText}>⚠️ {addressError}</Text>
        ) : null}

        <Text style={styles.label}>I want to *</Text>
        <View style={styles.roleContainer}>
          <TouchableOpacity
            style={[styles.roleCard, role === 'requester' && styles.roleCardActive]}
            onPress={() => setRole('requester')}>
            <Text style={styles.roleEmoji}>🛍️</Text>
            <Text style={[styles.roleTitle, role === 'requester' && styles.roleTitleActive]}>
              I need groceries
            </Text>
            <Text style={styles.roleDesc}>Request items from shoppers</Text>
            {role === 'requester' && <Text style={styles.roleCheck}>✓</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, role === 'shopper' && styles.roleCardActive]}
            onPress={() => setRole('shopper')}>
            <Text style={styles.roleEmoji}>🚶</Text>
            <Text style={[styles.roleTitle, role === 'shopper' && styles.roleTitleActive]}>
              I can carry
            </Text>
            <Text style={styles.roleDesc}>Shop for neighbors & earn</Text>
            {role === 'shopper' && <Text style={styles.roleCheck}>✓</Text>}
          </TouchableOpacity>

        
        </View>

        <View style={styles.privacyNote}>
          <Text style={styles.privacyText}>
            🔒 Your address and email are never shared.{"\n"}
            Only your zip code is used for matching.
          </Text>
        </View>

        {!isFormValid() && (firstName || email || zipCode || address || role) ? (
          <View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>Please complete:</Text>
            {!firstName && <Text style={styles.summaryItem}>• First name</Text>}
            {!email && <Text style={styles.summaryItem}>• Email address</Text>}
            {emailError ? <Text style={styles.summaryItem}>• Fix email error</Text> : null}
            {!zipCode && <Text style={styles.summaryItem}>• Zip code</Text>}
            {zipError ? <Text style={styles.summaryItem}>• Fix zip code error</Text> : null}
            {!address && <Text style={styles.summaryItem}>• Home address</Text>}
            {!role && <Text style={styles.summaryItem}>• Select your role</Text>}
          </View>
        ) : null}

        <TouchableOpacity
          style={[
            styles.button,
            (!isFormValid() || loading) && styles.buttonDisabled
          ]}
          onPress={handleContinue}
          disabled={!isFormValid() || loading}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Continue →</Text>
          )}
        </TouchableOpacity>

      </View>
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
    alignItems: 'center',
    marginBottom: 30,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#888888',
    textAlign: 'center',
  },
  form: {
    marginBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
    marginTop: 16,
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333333',
  },
  inputError: {
    borderColor: '#E74C3C',
    backgroundColor: '#FFF8F8',
  },
  inputValid: {
    borderColor: '#2ECC71',
    backgroundColor: '#F8FFF8',
  },
  addressInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  validBadge: {
    position: 'absolute',
    right: 12,
    top: 14,
    fontSize: 18,
  },
  errorText: {
    fontSize: 13,
    color: '#E74C3C',
    marginTop: 5,
    marginLeft: 4,
  },
  successText: {
    fontSize: 13,
    color: '#2ECC71',
    marginTop: 5,
    marginLeft: 4,
    fontWeight: '500',
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
    marginBottom: 4,
  },
  suggestionChip: {
    backgroundColor: '#E8F4FF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#278BF5',
  },
  suggestionText: {
    fontSize: 13,
    color: '#278BF5',
    fontWeight: '500',
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  roleCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    position: 'relative',
  },
  roleCardActive: {
    borderColor: '#278BF5',
    backgroundColor: '#F0F7FF',
  },
  roleEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  roleTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 4,
  },
  roleTitleActive: {
    color: '#278BF5',
  },
  roleDesc: {
    fontSize: 10,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 14,
  },
  roleCheck: {
    position: 'absolute',
    top: 6,
    right: 8,
    fontSize: 14,
    color: '#278BF5',
    fontWeight: 'bold',
  },
  privacyNote: {
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
    marginBottom: 20,
  },
  privacyText: {
    fontSize: 13,
    color: '#278BF5',
    lineHeight: 20,
    textAlign: 'center',
  },
  summaryBox: {
    backgroundColor: '#FFF8E7',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F4A124',
  },
  summaryTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F4A124',
    marginBottom: 6,
  },
  summaryItem: {
    fontSize: 13,
    color: '#7A4F00',
    marginBottom: 2,
  },
  button: {
    backgroundColor: '#278BF5',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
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
});