import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import {
  BackButton,
  EShifaLogo,
  GradientFill,
  PillButton,
  ScreenContainer,
  SheetHandle,
} from '../../shared/AuthComponents';
import {
  AccountGrey,
  ArrowShortWhite,
  BackBlack,
  Calendar,
  CheckboxCheck,
  CheckGreen,
  ChevronDownGrey,
  EmailGrey,
  PickerChevron,
  Reload,
  UnlockGrey,
} from '../../shared/icons';
import { digitsOnly, isValidEmail } from '../../shared/validation';
import { CalendarSheet, OptionSheet, formatDate } from '../../shared/Pickers';
import styles, { headerGradient } from './CreateProfile.styles';
import EyeIcon from '../../shared/EyeIcon';

const GENDERS = ['Male', 'Female', 'Other'];

// Patients must be at least 1 year old; nobody older than 120.
const today = new Date();
const MAX_DOB = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
const MIN_DOB = new Date(today.getFullYear() - 120, 0, 1);

function Label({ children, style }) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

// Figma: "Screen 4 Complete Your Profile" (patient sign up)
export default function CreateProfile({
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
  const [dob, setDob] = useState(null);
  const [gender, setGender] = useState('');
  const [picker, setPicker] = useState(null); // 'dob' | 'gender' | null
  const [agreed, setAgreed] = useState(false);

  const passwordsMatch = confirmPassword.length > 0 && confirmPassword === password;


  const createProfile = () => {
    const problems = [];
    if (!name.trim()) problems.push('full name');
    if (!isValidEmail(email)) problems.push('a valid email address');
    if (password.length < 8) problems.push('a password of at least 8 characters');
    if (!passwordsMatch) problems.push('a matching password confirmation');
    if (digitsOnly(phone).length < 10) problems.push('a valid mobile number');
    if (!dob) problems.push('your date of birth');
    if (!gender) problems.push('your gender');
    if (problems.length) {
      Alert.alert('Missing information', `Please add ${problems.join(', ')}.`);
      return;
    }
    if (!agreed) {
      Alert.alert('Terms', 'Please accept the Terms of Service and Privacy Policy.');
      return;
    }
    onContinue();
  };

  return (
    <ScreenContainer
      headerStyle={styles.fixedHeader}
      header={
        <View style={styles.bar}>
          <BackButton onPress={onBack} style={styles.barBack}>
            <BackBlack />
          </BackButton>
          <Text style={styles.barTitle}>Create Profile</Text>
        </View>
      }>
      <View style={styles.header}>
        <View style={styles.headerGradient}>
          <GradientFill {...headerGradient} />
        </View>
        <EShifaLogo variant="white" width={266} height={241} style={styles.logo} />
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle}>
          <SheetHandle />
        </View>
        <Text style={styles.title}>Create Your Profile</Text>
        <Text style={styles.subtitle}>
          Just a few more details to set up your account
        </Text>

        <Label style={styles.nameLabel}>Full Name*</Label>
        <View style={[styles.box, styles.nameBox]}>
          <View style={styles.leadingIcon}>
            <AccountGrey />
          </View>
          <TextInput
            accessibilityLabel="Full Name"
            style={styles.input}
            placeholder="Jack Henry"
            placeholderTextColor={colors.grey}
            autoCapitalize="words"
            value={name}
            onChangeText={setName}
          />
        </View>

        <Label style={styles.emailLabel}>Email Address*</Label>
        <View style={[styles.box, styles.emailBox]}>
          <View style={[styles.leadingIcon, styles.emailIcon]}>
            <EmailGrey />
          </View>
          <TextInput
            accessibilityLabel="Email Address"
            style={[styles.input, styles.emailInput]}
            placeholder="JackHenry123@gmail.com"
            placeholderTextColor={colors.grey}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={onChangeEmail}
          />
        </View>

        <Label style={styles.passwordLabel}>Password*</Label>
        <View style={[styles.box, styles.nameBox]}>
          <View style={styles.leadingIcon}>
            <UnlockGrey />
          </View>
          <TextInput
            accessibilityLabel="Password"
            style={[styles.input, styles.passwordInput]}
            placeholder="••••••••••"
            placeholderTextColor={colors.grey}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            hitSlop={10}
            onPress={() => setShowPassword(v => !v)}
            style={styles.trailingIcon}>
            <EyeIcon visible={showPassword} />
          </Pressable>
        </View>

        <Label style={styles.confirmLabel}>Confirm Password*</Label>
        <View style={[styles.box, styles.confirmBox]}>
          <View style={styles.reloadIcon}>
            <Reload />
          </View>
          <TextInput
            accessibilityLabel="Confirm Password"
            style={[styles.input, styles.confirmInput]}
            placeholder="MedSecure2024!"
            placeholderTextColor={colors.grey}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          {passwordsMatch ? (
            <View style={styles.matchIcon}>
              <CheckGreen />
            </View>
          ) : null}
        </View>

        <Label style={styles.mobileLabel}>Mobile Number*</Label>
        <View style={styles.mobileRow}>
          <View style={styles.countryBox}>
            <Text style={styles.countryText}>🇵🇰 +92</Text>
            <View style={styles.countryChevron}>
              <PickerChevron />
            </View>
          </View>
          <View style={[styles.mobileBox]}>
            <TextInput
              accessibilityLabel="Mobile Number"
              style={styles.mobileInput}
              placeholder="xxxxxxxxxx"
              placeholderTextColor={colors.grey}
              keyboardType="phone-pad"
              maxLength={11}
              value={phone}
              onChangeText={onChangePhone}
            />
          </View>
        </View>

        <View style={styles.dobRow}>
          <View style={styles.dobColumn}>
            <Label style={styles.inlineLabel}>Date of Birth*</Label>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Date of Birth"
              onPress={() => setPicker('dob')}
              style={styles.smallBox}>
              <View style={styles.calendarIcon}>
                <Calendar />
              </View>
              <Text
                numberOfLines={1}
                style={[styles.dobInput, styles.dobValue, !dob && styles.placeholder]}>
                {dob ? formatDate(dob) : 'DD / MM / YYYY'}
              </Text>
            </Pressable>
          </View>
          <View style={styles.dobColumn}>
            <Label style={styles.inlineLabel}>Gender*</Label>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Gender"
              onPress={() => setPicker('gender')}
              style={[styles.smallBox, styles.genderBox]}>
              <Text style={[styles.genderText, !gender && styles.placeholder]}>
                {gender || 'Select'}
              </Text>
              <View style={styles.genderChevron}>
                <ChevronDownGrey />
              </View>
            </Pressable>
          </View>
        </View>

        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: agreed }}
          testID="terms-checkbox"
          onPress={() => setAgreed(v => !v)}
          style={styles.terms}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed ? <CheckboxCheck /> : null}
          </View>
          <Text style={styles.termsText}>
            I agree to eShifa's{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>. I consent to
            encrypted cross-border clinical record handling under{' '}
            <Text style={styles.termsStrong}>GDPR &amp; PMDC</Text> health
            regulations.
          </Text>
        </Pressable>

        <PillButton
          title="Continue"
          testID="auth-create-account"
          onPress={createProfile}
          style={styles.continueButton}
          textStyle={styles.continueText}
          rightIcon={<ArrowShortWhite />}
          rightIconStyle={styles.continueIcon}
        />

        <View style={styles.signInRow}>
          <Text style={styles.signInPrompt}>Already have an account? </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign In"
            testID="sign-in"
            hitSlop={8}
            onPress={onSignIn}>
            <Text style={styles.signInAction}>Sign In</Text>
          </Pressable>
        </View>
      </View>
      <CalendarSheet
        visible={picker === 'dob'}
        title="Date of Birth"
        value={dob}
        minDate={MIN_DOB}
        maxDate={MAX_DOB}
        onSelect={setDob}
        onClose={() => setPicker(null)}
      />
      <OptionSheet
        visible={picker === 'gender'}
        title="Select Gender"
        options={GENDERS}
        selected={gender}
        onSelect={setGender}
        onClose={() => setPicker(null)}
      />
    </ScreenContainer>
  );
}
