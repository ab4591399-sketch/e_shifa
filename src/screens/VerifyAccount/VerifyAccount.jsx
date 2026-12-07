import React, { useState } from 'react';
import { Alert, Image, Pressable, Text, View } from 'react-native';
import {
  AuthButton,
  AuthField,
  AuthHeader,
  AuthIntro,
  AuthLayout,
} from '../../shared/AuthComponents';
import styles from './VerifyAccount.styles';

export default function VerifyAccount({ email, onBack }) {
  const [code, setCode] = useState('');

  const verify = () => {
    if (code.trim().length < 4) {
      Alert.alert('Enter verification code', 'Please enter the code we sent.');
      return;
    }
    Alert.alert('Design preview', 'Account verification is ready to connect.');
  };

  return (
    <AuthLayout>
      <AuthHeader onBack={onBack} />
      <View style={styles.illustrationWrap}>
        <Image
          source={require('../../../public/verify_your_account_icon.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>
      <AuthIntro
        title="Verify your account"
        description={`We sent a verification code to ${email || 'your email address'}. Enter it below to confirm your account.`}
      />
      <View style={styles.form}>
        <AuthField
          label="Verification code"
          placeholder="Enter your code"
          value={code}
          onChangeText={setCode}
          icon={require('../../../public/check.png')}
          keyboardType="phone-pad"
        />
      </View>
      <AuthButton title="Verify account" onPress={verify} />
      <View style={styles.resend}>
        <Text style={styles.resendText}>Didn’t receive a code? </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            Alert.alert(
              'Code sent',
              'A new verification code will be sent when authentication is connected.',
            )
          }>
          <Text style={styles.resendAction}>Resend code</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}
