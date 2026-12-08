import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import { PillButton } from '../../shared/AuthComponents';
import {
  CheckboxCheck,
  CheckGreen,
  Reload,
  UnlockGrey,
} from '../../shared/icons';
import { FormScreen } from '../../shared/Settings2Components';
import styles from './ChangePin.styles';
import EyeIcon from '../../shared/EyeIcon';

const MIN_PIN_LENGTH = 6;

// Figma: "Change PIN" (253:874)
export default function ChangePin({ navigation }) {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [agreed, setAgreed] = useState(true);

  const newPinValid = newPin.length >= MIN_PIN_LENGTH;
  const pinsMatch = newPinValid && confirmPin === newPin;

  const submit = () => {
    if (!currentPin) {
      Alert.alert('Change PIN', 'Please enter your current PIN.');
      return;
    }
    if (!newPinValid) {
      Alert.alert(
        'Change PIN',
        `Your new PIN must be at least ${MIN_PIN_LENGTH} characters.`,
      );
      return;
    }
    if (!pinsMatch) {
      Alert.alert('Change PIN', 'The new PIN and confirmation do not match.');
      return;
    }
    if (newPin === currentPin) {
      Alert.alert('Change PIN', 'Choose a PIN different from your current one.');
      return;
    }
    if (!agreed) {
      Alert.alert('Terms', 'Please accept the Terms of Service and Privacy Policy.');
      return;
    }
    Alert.alert('PIN updated', 'Your app PIN has been changed successfully.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormScreen navigation={navigation} title="Change PIN">
      <Text style={styles.subtitle}>Update your app PIN for better security</Text>

      <Text style={[styles.label, styles.currentLabel]}>Enter Current PIN*</Text>
      <View style={styles.box}>
        <View style={styles.leadingIcon}>
          <UnlockGrey />
        </View>
        <TextInput
          accessibilityLabel="Current PIN"
          testID="current-pin-input"
          style={[styles.input, styles.currentInput]}
          placeholder="••••••••••"
          placeholderTextColor={colors.grey}
          secureTextEntry={!showPin}
          autoCapitalize="none"
          value={currentPin}
          onChangeText={setCurrentPin}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'}
          hitSlop={10}
          onPress={() => setShowPin(v => !v)}
          style={styles.trailingIcon}>
          <EyeIcon visible={showPin} />
        </Pressable>
      </View>

      <Text style={[styles.label, styles.newLabel]}>Enter New PIN*</Text>
      <View style={styles.box}>
        <View style={styles.reloadIcon}>
          <Reload />
        </View>
        <TextInput
          accessibilityLabel="New PIN"
          testID="new-pin-input"
          style={[styles.input, styles.pinInput]}
          placeholder="MedSecure2024!"
          placeholderTextColor={colors.grey}
          secureTextEntry={!showPin}
          autoCapitalize="none"
          value={newPin}
          onChangeText={setNewPin}
        />
        {newPinValid ? (
          <View style={styles.checkIcon}>
            <CheckGreen />
          </View>
        ) : null}
      </View>

      <Text style={[styles.label, styles.newLabel]}>Confirm New PIN*</Text>
      <View style={styles.box}>
        <View style={styles.reloadIcon}>
          <Reload />
        </View>
        <TextInput
          accessibilityLabel="Confirm New PIN"
          testID="confirm-pin-input"
          style={[styles.input, styles.pinInput]}
          placeholder="MedSecure2024!"
          placeholderTextColor={colors.grey}
          secureTextEntry={!showPin}
          autoCapitalize="none"
          value={confirmPin}
          onChangeText={setConfirmPin}
        />
        {pinsMatch ? (
          <View style={styles.checkIcon}>
            <CheckGreen />
          </View>
        ) : null}
      </View>

      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: agreed }}
        testID="change-pin-terms"
        onPress={() => setAgreed(v => !v)}
        style={styles.terms}>
        <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
          {agreed ? <CheckboxCheck /> : null}
        </View>
        <Text style={styles.termsText}>
          I agree to eShifa's{' '}
          <Text
            accessibilityRole="link"
            style={styles.termsLink}
            onPress={() => navigation.navigate('terms')}>
            Terms of Service
          </Text>{' '}
          and{' '}
          <Text
            accessibilityRole="link"
            style={styles.termsLink}
            onPress={() => navigation.navigate('privacyPolicy')}>
            Privacy Policy
          </Text>
          . I consent to encrypted cross-border clinical record handling under{' '}
          <Text style={styles.termsStrong}>GDPR &amp; PMDC</Text> health
          regulations.
        </Text>
      </Pressable>

      <PillButton
        title="Change PIN"
        testID="change-pin-submit"
        onPress={submit}
        style={styles.cta}
      />
    </FormScreen>
  );
}
