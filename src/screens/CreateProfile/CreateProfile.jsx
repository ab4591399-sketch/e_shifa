import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import {
  AuthButton,
  AuthField,
  AuthHeader,
  AuthIntro,
  AuthLayout,
  AuthSwitch,
  AuthTerms,
} from '../../shared/AuthComponents';
import styles from './CreateProfile.styles';

export default function CreateProfile({
  role,
  email,
  phone,
  onChangeEmail,
  onChangePhone,
  onBack,
  onContinue,
  onSignIn,
}) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const createProfile = () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      Alert.alert('Missing information', 'Please complete all profile fields.');
      return;
    }
    onContinue();
  };

  return (
    <AuthLayout>
      <AuthHeader onBack={onBack} />
      <AuthIntro
        role={role}
        title="Create your profile"
        description="Add your details to set up your eShifa account."
      />
      <View style={styles.form}>
        <AuthField
          label="Full name"
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
          icon={require('../../../public/check.png')}
          autoCapitalize="words"
        />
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
          label="Phone number"
          placeholder="Enter your phone number"
          value={phone}
          onChangeText={onChangePhone}
          icon={require('../../../public/phone.png')}
          keyboardType="phone-pad"
        />
        <AuthField
          label="Create password"
          placeholder="At least 8 characters"
          value={password}
          onChangeText={setPassword}
          icon={require('../../../public/password.png')}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>
      <AuthButton title="Create Account" onPress={createProfile} />
      <AuthSwitch
        prompt="Already have an account?"
        action="Sign in"
        onPress={onSignIn}
      />
      <AuthTerms />
    </AuthLayout>
  );
}
