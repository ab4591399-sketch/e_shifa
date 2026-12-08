import React, { useState } from 'react';
import { Alert } from 'react-native';
import { PasswordField, PasswordSheet } from '../../shared/PasswordSheet';

// Figma: "Change Password" (full-page form)
export default function ChangePassword({ navigation }) {
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const matches = confirm.length > 0 && confirm === password;

  const submit = () => {
    if (!current) {
      Alert.alert('Current password', 'Please enter your current password.', [
        { text: 'Forgot password?', onPress: () => navigation.navigate('forgotPassword') },
        { text: 'OK' },
      ]);
      return;
    }
    if (password.length < 8) {
      Alert.alert('New password', 'Use at least 8 characters.');
      return;
    }
    if (!matches) {
      Alert.alert('Confirm password', 'The passwords do not match.');
      return;
    }
    Alert.alert('Password updated', 'Your password has been changed.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <PasswordSheet
      title="Change Password"
      subtitle="Update your account password for better security"
      onBack={() => navigation.goBack()}
      ctaTitle="Update Password"
      ctaTestID="change-password-submit"
      onSubmit={submit}>
      <PasswordField
        label="Enter Current Password*"
        value={current}
        onChangeText={setCurrent}
      />
      <PasswordField
        label="Enter New Password*"
        kind="confirm"
        value={password}
        onChangeText={setPassword}
        valid={password.length >= 8}
      />
      <PasswordField
        label="Confirm New Password*"
        kind="confirm"
        value={confirm}
        onChangeText={setConfirm}
        valid={matches}
      />
    </PasswordSheet>
  );
}
