import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import {
  OrDivider,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import {
  FieldLabel,
  LoginHeader,
  LoginSectionIntro,
  PasswordField,
  PhoneNumberField,
  SignUpPrompt,
} from '../../shared/LoginFields';
import {
  ArrowForwardWhite,
  ArrowShortWhite,
  EmailWhite,
  PhoneYellow,
} from '../../shared/icons';
import styles, { loginGradient } from './LoginPhone.styles';

// Figma: "Login 1" (patient login with phone number + password)
export default function LoginPhone({
  phone,
  onChangePhone,
  onBack,
  onContinue,
  onLoginWithEmail,
  onSignUp,
}) {
  const [password, setPassword] = useState('');

  const continueWithPhone = () => {
    if (phone.replace(/\D/g, '').length < 10) {
      Alert.alert('Check your number', 'Enter a valid phone number to continue.');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Password required', 'Enter your password to continue.');
      return;
    }
    onContinue();
  };

  return (
    <ScreenContainer
      gradient={loginGradient}
      header={<LoginHeader variant="patient" onBack={onBack} />}>
      <Text style={styles.title}>{'Better Care,Brighter\nTomorrow'}</Text>
      <Text style={styles.subtitle}>Your health,our priority</Text>

      <LoginSectionIntro
        style={styles.section}
        icon={<PhoneYellow />}
        title="Enter Your Phone Number"
        description={'We’ll send you a verification code\nto keep your account secure.'}
      />

      <FieldLabel style={styles.phoneLabel}>Phone Number</FieldLabel>
      <PhoneNumberField
        value={phone}
        onChangeText={onChangePhone}
        style={styles.phoneField}
      />

      <FieldLabel style={styles.passwordLabel}>Password</FieldLabel>
      <PasswordField
        value={password}
        onChangeText={setPassword}
        style={styles.passwordField}
      />

      <PillButton
        title="Continue"
        testID="auth-continue"
        onPress={continueWithPhone}
        style={styles.continueButton}
        textStyle={styles.continueText}
        rightIcon={<ArrowShortWhite />}
        rightIconStyle={styles.continueIcon}
      />

      <OrDivider style={styles.divider} />

      <PillButton
        title="Login with Email"
        testID="login-with-email"
        onPress={onLoginWithEmail}
        style={styles.emailButton}
        textStyle={styles.emailText}
        leftIcon={<EmailWhite />}
        leftIconStyle={styles.emailIcon}
        rightIcon={<ArrowForwardWhite />}
        rightIconStyle={styles.emailArrow}
      />
      <SignUpPrompt onPress={onSignUp} />
      <View style={styles.bottomSpace} />
    </ScreenContainer>
  );
}
