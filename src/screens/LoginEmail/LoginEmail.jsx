import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import {
  OrDivider,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import {
  EmailField,
  FieldLabel,
  LoginHeader,
  LoginSectionIntro,
  PasswordField,
  SignUpPrompt,
} from '../../shared/LoginFields';
import { ArrowRightBoldWhite, EmailYellow } from '../../shared/icons';
import { isValidEmail } from '../../shared/validation';
import styles, { loginEmailGradient } from './LoginEmail.styles';

// Figma: "Login 2" (patient login with email + password)
export default function LoginEmail({
  email,
  onChangeEmail,
  onBack,
  onContinue,
  onLoginWithPhone,
  onSignUp,
}) {
  const [password, setPassword] = useState('');

  const continueWithEmail = () => {
    if (!isValidEmail(email)) {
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
    <ScreenContainer
      gradient={loginEmailGradient}
      header={<LoginHeader variant="patient" onBack={onBack} />}>
      <Text style={styles.title}>Access Your Health Records</Text>
      <Text style={styles.subtitle}>
        {'Log in to manage appointments,\nconsultations and more.'}
      </Text>

      <LoginSectionIntro
        style={styles.section}
        icon={<EmailYellow />}
        title="Enter Your Email"
        description="We’ll send you a verification code to your email address."
        titleStyle={styles.sectionTitle}
        descriptionStyle={styles.sectionDescription}
      />

      <FieldLabel style={styles.emailLabel}>Email</FieldLabel>
      <EmailField
        value={email}
        onChangeText={onChangeEmail}
        style={styles.emailField}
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
        onPress={continueWithEmail}
        style={styles.continueButton}
        textStyle={styles.buttonText}
        rightIcon={<ArrowRightBoldWhite />}
        rightIconStyle={styles.continueIcon}
      />

      <OrDivider style={styles.divider} />

      <PillButton
        title="Login with Phone Number"
        testID="login-with-number"
        onPress={onLoginWithPhone}
        style={styles.phoneButton}
        textStyle={[styles.buttonText, styles.phoneText]}
        rightIcon={<ArrowRightBoldWhite />}
        rightIconStyle={styles.phoneIcon}
      />
      <SignUpPrompt onPress={onSignUp} />
      <View style={styles.bottomSpace} />
    </ScreenContainer>
  );
}
