import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import {
  AuthButton,
  AuthField,
  AuthHeader,
  AuthIntro,
  AuthLayout,
  AuthTerms,
} from '../../shared/AuthComponents';
import styles from './LoginEmail.styles';

export default function LoginEmail({
  email,
  onChangeEmail,
  onBack,
  onContinue,
  onLoginWithNumber,
}) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const continueWithEmail = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Check your email', 'Enter a valid email address to continue.');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Password required', 'Enter your password to continue.');
      return;
    }
    onContinue();
  };

  return (
    <AuthLayout>
      <AuthHeader onBack={onBack} />
      <AuthIntro
        title="Login with Email"
        description="Enter your email and password to continue."
      />
      <View style={styles.form}>
        <AuthField
          label="Email address"
          placeholder="you@example.com"
          value={email}
          onChangeText={onChangeEmail}
          icon={require('../../../public/email.png')}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <AuthField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          icon={require('../../../public/password.png')}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          accessory={
            <Pressable
              accessibilityRole="button"
              onPress={() => setShowPassword(value => !value)}
              hitSlop={8}>
              <Text style={styles.showPassword}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            </Pressable>
          }
        />
      </View>
      <AuthButton title="Continue" onPress={continueWithEmail} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Login with Number"
        testID="login-with-number"
        onPress={onLoginWithNumber}
        style={styles.phoneButton}>
        <Text style={styles.phoneButtonText}>Login with Number</Text>
      </Pressable>
      <AuthTerms />
    </AuthLayout>
  );
}
