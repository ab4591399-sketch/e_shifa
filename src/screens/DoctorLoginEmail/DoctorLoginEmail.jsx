import React from 'react';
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
  SignUpPrompt,
} from '../../shared/LoginFields';
import { ArrowRightBoldWhite, EmailYellow } from '../../shared/icons';
import { isValidEmail } from '../../shared/validation';
import styles, { doctorLoginEmailGradient } from './DoctorLoginEmail.styles';

// Figma: "Doctor Login 2" (doctor login with email -> OTP)
export default function DoctorLoginEmail({
  email,
  onChangeEmail,
  onBack,
  onContinue,
  onLoginWithPhone,
  onSignUp,
}) {
  const continueWithEmail = () => {
    if (!isValidEmail(email)) {
      Alert.alert('Check your email', 'Enter a valid email address to continue.');
      return;
    }
    onContinue();
  };

  return (
    <ScreenContainer
      gradient={doctorLoginEmailGradient}
      header={<LoginHeader variant="doctor" onBack={onBack} />}>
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
      <SignUpPrompt onPress={onSignUp} action="Sign Up" />
      <View style={styles.bottomSpace} />
    </ScreenContainer>
  );
}
