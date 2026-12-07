import React from 'react';
import { Alert, View } from 'react-native';
import {
  AuthButton,
  AuthField,
  AuthHeader,
  AuthIntro,
  AuthLayout,
  AuthTerms,
} from '../../shared/AuthComponents';
import styles from './LoginPhone.styles';

export default function LoginPhone({
  phone,
  onChangePhone,
  onBack,
  onContinue,
}) {
  const continueWithPhone = () => {
    if (phone.replace(/\D/g, '').length < 7) {
      Alert.alert('Check your number', 'Enter a valid phone number to continue.');
      return;
    }
    onContinue();
  };

  return (
    <AuthLayout>
      <AuthHeader onBack={onBack} />
      <AuthIntro
        title="Login with Number"
        description="Enter the phone number linked to your eShifa account."
      />
      <View style={styles.form}>
        <AuthField
          label="Phone number"
          placeholder="Enter your phone number"
          value={phone}
          onChangeText={onChangePhone}
          icon={require('../../../public/phone.png')}
          keyboardType="phone-pad"
        />
      </View>
      <AuthButton title="Continue" onPress={continueWithPhone} />
      <AuthTerms />
    </AuthLayout>
  );
}
