import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import {
  CroppedImage,
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import DoctorHeader from '../../shared/DoctorHeader';
import {
  ArrowRightWhiteSmall,
  CaretDownSmall,
  CheckboxTick,
  CheckCircleNavy,
  LockBlue,
  LockResetBlue,
  MailBlue,
  MedicalBag,
  PhoneBlue,
  ShieldSmall,
  StethoscopeBlue,
} from '../../shared/icons';
import { digitsOnly, isValidEmail } from '../../shared/validation';
import styles, {
  cardGradient,
  photoCrop,
  signUpGradient,
} from './DoctorSignUp.styles';
import EyeIcon from '../../shared/EyeIcon';

function Field({ icon, iconStyle, trailing, style, ...inputProps }) {
  return (
    <View style={[styles.inputBox, style]}>
      <View style={[styles.inputIcon, iconStyle]}>{icon}</View>
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.greyLight}
        {...inputProps}
      />
      {trailing}
    </View>
  );
}

// Figma: "Doctor Sign UP" (doctor registration step 1)
export default function DoctorSignUp({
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
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const passwordsMatch = confirmPassword.length > 0 && confirmPassword === password;

  const uploadPhoto = () =>
    Alert.alert(
      'Upload Profile Picture',
      'Photo upload will be available once an image picker is connected.',
    );

  const submit = () => {
    const problems = [];
    if (!name.trim()) problems.push('your full name');
    if (!isValidEmail(email)) problems.push('a valid email address');
    if (digitsOnly(phone).length < 10) problems.push('a valid phone number');
    if (password.length < 8) problems.push('a password of at least 8 characters');
    if (!passwordsMatch) problems.push('a matching password confirmation');
    if (problems.length) {
      Alert.alert('Missing information', `Please add ${problems.join(', ')}.`);
      return;
    }
    if (!agreed) {
      Alert.alert('Terms', 'Please accept the Doctor Terms of Service and Privacy Policy.');
      return;
    }
    onContinue();
  };

  return (
    <ScreenContainer
      gradient={signUpGradient}
      header={<DoctorHeader title="Doctor Onboarding" onBack={onBack} />}>

      <View style={styles.card}>
        <GradientFill {...cardGradient} radius={20} />
        <View style={styles.cardCopy}>
          <View style={styles.badge}>
            <ShieldSmall />
            <Text style={styles.badgeText}>Doctor Registration</Text>
          </View>
          <Text style={styles.cardTitle}>Join eShifa as a Doctor</Text>
          <Text style={styles.cardDescription}>
            {'Create your professional account to\nmanage patient appointments.'}
          </Text>
        </View>
        <View style={styles.cardIcon}>
          <MedicalBag />
        </View>
      </View>

      <View style={styles.uploadRow}>
        <Text style={styles.uploadTitle}>Upload Profile Picture</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Upload profile picture"
          onPress={uploadPhoto}
          style={({ pressed }) => [styles.uploadButton, pressed && styles.pressed]}>
          <Text style={styles.uploadText}>Upload</Text>
        </Pressable>
        <CroppedImage
          source={require('../../../public/images/doctor_signup_photo.png')}
          crop={photoCrop}
          style={styles.photo}
        />
      </View>

      <View style={styles.form}>
        <View style={styles.nameField}>
          <Text style={[styles.label, styles.nameLabel]}>Full Name*</Text>
          <Field
            accessibilityLabel="Full Name"
            icon={<StethoscopeBlue />}
            placeholder="Dr. Ali Ahmed"
            autoCapitalize="words"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, styles.emailLabel]}> Email Address*</Text>
          <Field
            accessibilityLabel="Email Address"
            icon={<MailBlue />}
            iconStyle={styles.mailIcon}
            placeholder="ali.janjua@eshifa.pk"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={onChangeEmail}
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, styles.phoneLabel]}>Phone Number*</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.flag}>🇵🇰</Text>
              <Text style={styles.codeText}>+92</Text>
              <CaretDownSmall />
            </View>
            <Field
              accessibilityLabel="Phone Number"
              icon={<PhoneBlue />}
              iconStyle={styles.phoneIcon}
              style={styles.phoneInputBox}
              placeholder="300 1234567"
              keyboardType="phone-pad"
              maxLength={11}
              value={phone}
              onChangeText={onChangePhone}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
          <Field
            accessibilityLabel="Password"
            icon={<LockBlue />}
            iconStyle={styles.lockIcon}
            placeholder="SecurePass123"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
            trailing={
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                hitSlop={10}
                onPress={() => setShowPassword(v => !v)}
                style={styles.eyeButton}>
                <EyeIcon visible={showPassword} color="#1A8BC7" />
              </Pressable>
            }
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, styles.confirmLabel]}>Confirm Password</Text>
          <Field
            accessibilityLabel="Confirm Password"
            icon={<LockResetBlue />}
            placeholder="SecurePass123"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            trailing={
              passwordsMatch ? (
                <View style={styles.matchIcon}>
                  <CheckCircleNavy />
                </View>
              ) : null
            }
          />
        </View>
      </View>

      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: agreed }}
        testID="doctor-terms-checkbox"
        onPress={() => setAgreed(v => !v)}
        style={styles.terms}>
        <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
          {agreed ? <CheckboxTick /> : null}
        </View>
        <Text style={styles.termsText}>
          I agree to the{' '}
          <Text style={styles.termsLink}>eShifa Doctor Terms of Service</Text>
          {' & '}
          <Text style={styles.termsLink}>Privacy Policy</Text>.
        </Text>
      </Pressable>

      <PillButton
        title="Continue to Professional Details"
        testID="doctor-signup-continue"
        onPress={submit}
        style={styles.cta}
        textStyle={styles.ctaText}
        rightIcon={<ArrowRightWhiteSmall />}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Already registered? Sign in"
        testID="doctor-sign-in"
        onPress={onSignIn}
        style={styles.signIn}>
        <Text style={styles.signInText}>Already registered? </Text>
      </Pressable>
    </ScreenContainer>
  );
}
