import React, { useState } from 'react';
import { Alert } from 'react-native';
import { PasswordField, PasswordSheet } from '../../shared/PasswordSheet';

// Figma: "forget Password" (full-page form)
export default function ForgotPassword({ navigation }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const matches = confirm.length > 0 && confirm === password;

  const submit = () => {
    if (password.length < 8) {
      Alert.alert('New password', 'Use at least 8 characters.');
      return;
    }
    if (!matches) {
      Alert.alert('Confirm password', 'The passwords do not match.');
      return;
    }
    Alert.alert('Password updated', 'You can now sign in with your new password.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <PasswordSheet
      title="Forgot Password"
      subtitle="Update your account password for better security"
      onBack={() => navigation.goBack()}
      ctaTitle="Reset Password"
      ctaTestID="forgot-password-submit"
      onSubmit={submit}>
      <PasswordField
        label="Enter New Password*"
        value={password}
        onChangeText={setPassword}
      />
      <PasswordField
        label="Confirm New Password"
        kind="confirm"
        value={confirm}
        onChangeText={setConfirm}
        valid={matches}
      />
    </PasswordSheet>
  );
}
