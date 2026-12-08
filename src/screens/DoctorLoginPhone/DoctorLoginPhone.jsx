import React from 'react';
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
  PhoneNumberField,
  SignUpPrompt,
} from '../../shared/LoginFields';
import {
  ArrowForwardWhite,
  ArrowShortWhite,
  EmailWhite,
  PhoneYellow,
} from '../../shared/icons';
import styles, { doctorLoginGradient } from './DoctorLoginPhone.styles';

// Figma: "Doctor Login 1" (doctor login with phone number -> OTP)
export default function DoctorLoginPhone({
  phone,
  onChangePhone,
  onBack,
  onContinue,
  onLoginWithEmail,
  onSignUp,
}) {
  const continueWithPhone = () => {
    if (phone.replace(/\D/g, '').length < 10) {
      Alert.alert('Check your number', 'Enter a valid phone number to continue.');
      return;
    }
    onContinue();
  };

  return (
    <ScreenContainer
      gradient={doctorLoginGradient}
      header={<LoginHeader variant="doctor" onBack={onBack} />}>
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
        showPhoneIcon
        style={styles.phoneField}
        codeStyle={styles.phoneCode}
        inputStyle={styles.phoneInput}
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
      <SignUpPrompt onPress={onSignUp} action="Sign Up" />
      <View style={styles.bottomSpace} />
    </ScreenContainer>
  );
}
