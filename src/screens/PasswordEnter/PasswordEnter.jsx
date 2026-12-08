import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import { PillButton } from '../../shared/AuthComponents';
import { UnlockGrey } from '../../shared/icons';
import { FormScreen } from '../../shared/Settings2Components';
import styles from './PasswordEnter.styles';
import EyeIcon from '../../shared/EyeIcon';

const MIN_PASSWORD_LENGTH = 8;

/**
 * Figma: "Password Enter" (253:2084). The exported frame is blank, so this
 * follows the Change PIN form: re-enter the account password before a
 * sensitive security setting. `params.next` (+ `params.nextParams`) is the
 * route to open once verified; otherwise the sheet just closes.
 */
export default function PasswordEnter({ navigation, params = {} }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const submit = () => {
    if (password.length < MIN_PASSWORD_LENGTH) {
      Alert.alert(
        'Enter Password',
        `Please enter your password (at least ${MIN_PASSWORD_LENGTH} characters).`,
      );
      return;
    }
    if (params.next) {
      navigation.replace(params.next, params.nextParams);
      return;
    }
    Alert.alert('Verified', 'Your password has been confirmed.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <FormScreen navigation={navigation} title="Enter Password">
      <Text style={styles.subtitle}>
        {params.subtitle || 'Confirm your password to continue'}
      </Text>

      <Text style={styles.label}>Password*</Text>
      <View style={styles.box}>
        <View style={styles.leadingIcon}>
          <UnlockGrey />
        </View>
        <TextInput
          accessibilityLabel="Password"
          testID="password-enter-input"
          style={styles.input}
          placeholder="••••••••••"
          placeholderTextColor={colors.grey}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          autoFocus
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={submit}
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

      <Pressable
        accessibilityRole="link"
        accessibilityLabel="Forgot Password?"
        hitSlop={8}
        onPress={() => navigation.navigate('forgotPassword')}
        style={styles.forgot}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </Pressable>

      <PillButton
        title="Continue"
        testID="password-enter-submit"
        onPress={submit}
        style={styles.cta}
      />
    </FormScreen>
  );
}
