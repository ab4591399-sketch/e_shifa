import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import colors from '../theme/colors';
import { BackButton, EShifaLogo } from './AuthComponents';
import {
  BackBlack,
  BackNavy,
  ChevronDownDark,
  EmailNavy,
  PhoneNavy,
  UnlockNavy,
} from './icons';
import styles from './loginFields.styles';
import EyeIcon from './EyeIcon';

/**
 * Back arrow + small logo row at the top of the login screens.
 * `patient` and `doctor` use slightly different sizes/positions in Figma.
 */
export function LoginHeader({ variant = 'patient', onBack }) {
  const doctor = variant === 'doctor';
  return (
    <View style={doctor ? styles.headerDoctor : styles.headerPatient}>
      <BackButton
        onPress={onBack}
        style={doctor ? styles.backDoctor : styles.backPatient}>
        {doctor ? <BackNavy /> : <BackBlack />}
      </BackButton>
      <EShifaLogo
        width={doctor ? 60.46 : 70.89}
        height={doctor ? 51.56 : 60.45}
        style={doctor ? styles.logoDoctor : styles.logoPatient}
      />
    </View>
  );
}

/** Navy circle icon + heading + helper text ("Enter Your Phone Number"). */
export function LoginSectionIntro({
  icon,
  title,
  description,
  style,
  titleStyle,
  descriptionStyle,
}) {
  return (
    <View style={[styles.sectionRow, style]}>
      <View style={styles.sectionCircle}>{icon}</View>
      <View style={styles.sectionCopy}>
        <Text style={[styles.sectionTitle, titleStyle]}>{title}</Text>
        <Text style={[styles.sectionDescription, descriptionStyle]}>
          {description}
        </Text>
      </View>
    </View>
  );
}

export function FieldLabel({ children, style }) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

/** "PK +92 ⌄  [phone icon]  3XX XXXXXXX" pill. */
export function PhoneNumberField({
  value,
  onChangeText,
  showPhoneIcon = false,
  style,
  codeStyle,
  inputStyle,
  iconStyle,
}) {
  return (
    <View style={[styles.phoneField, style]}>
      <View style={styles.phoneOverlay} />
      <View style={[styles.codeRow, codeStyle]}>
        <Text style={styles.codeText}>PK +92</Text>
        <View style={styles.codeChevron}>
          <ChevronDownDark />
        </View>
      </View>
      {showPhoneIcon ? (
        <View style={[styles.phoneIcon, iconStyle]}>
          <PhoneNavy />
        </View>
      ) : null}
      <TextInput
        accessibilityLabel="Phone Number"
        testID="phone-input"
        style={[styles.input, styles.phoneInput, inputStyle]}
        placeholder="3XX XXXXXXX"
        placeholderTextColor={colors.skyBlue}
        keyboardType="phone-pad"
        maxLength={11}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

export function EmailField({ value, onChangeText, style }) {
  return (
    <View style={[styles.emailField, style]}>
      <View style={styles.emailIcon}>
        <EmailNavy />
      </View>
      <TextInput
        accessibilityLabel="Email"
        testID="email-input"
        style={[styles.input, styles.emailInput]}
        placeholder="example@domain.com"
        placeholderTextColor={colors.skyBlue}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

export function PasswordField({ value, onChangeText, style }) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={[styles.passwordField, style]}>
      <View style={styles.unlockIcon}>
        <UnlockNavy />
      </View>
      <TextInput
        accessibilityLabel="Password"
        testID="password-input"
        style={[
          styles.input,
          styles.passwordInput,
          !visible && styles.passwordHidden,
        ]}
        placeholder="••••••••••"
        placeholderTextColor={colors.skyBlue}
        secureTextEntry={!visible}
        autoCapitalize="none"
        value={value}
        onChangeText={onChangeText}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        hitSlop={10}
        onPress={() => setVisible(v => !v)}
        style={styles.eyeButton}>
        <EyeIcon visible={visible} color="#1A8BC7" />
      </Pressable>
    </View>
  );
}

/** "Don't have an account? Create Profile" link under the login forms. */
export function SignUpPrompt({ onPress, action = 'Create Profile', style }) {
  return (
    <View style={[styles.signUpRow, style]}>
      <Text style={styles.signUpPrompt}>Don’t have an account? </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action}
        testID="go-sign-up"
        hitSlop={10}
        onPress={onPress}>
        <Text style={styles.signUpAction}>{action}</Text>
      </Pressable>
    </View>
  );
}
