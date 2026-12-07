import React from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Brand from './Brand';
import styles from './authComponents.styles';

export function AuthLayout({ children }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function AuthHeader({ onBack }) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={onBack}
        style={styles.backButton}>
        <Text style={styles.backArrow}>‹</Text>
      </Pressable>
      <Brand />
    </View>
  );
}

export function AuthIntro({ role, title, description }) {
  return (
    <View style={styles.intro}>
      {role && (
        <View style={styles.roleTag}>
          <View style={styles.roleDot} />
          <Text style={styles.roleText}>{role.toUpperCase()}</Text>
        </View>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

export function AuthField({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
  accessory,
  ...inputProps
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrap}>
        <Image source={icon} style={styles.fieldIcon} resizeMode="contain" />
        <TextInput
          accessibilityLabel={label}
          style={styles.textInput}
          placeholder={placeholder}
          placeholderTextColor="#9AAEB4"
          value={value}
          onChangeText={onChangeText}
          {...inputProps}
        />
        {accessory}
      </View>
    </View>
  );
}

export function AuthButton({ title, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      testID={`auth-${title.toLowerCase().replace(/\s+/g, '-')}`}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
      <Text style={styles.buttonText}>{title}</Text>
      <Text style={styles.buttonArrow}>→</Text>
    </Pressable>
  );
}

export function AuthSwitch({ prompt, action, onPress }) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchText}>{prompt} </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action}
        testID={action.toLowerCase().replace(/\s+/g, '-')}
        onPress={onPress}>
        <Text style={styles.switchAction}>{action}</Text>
      </Pressable>
    </View>
  );
}

export function AuthTerms() {
  return (
    <Text style={styles.terms}>
      By continuing, you agree to our Terms of Service and Privacy Policy.
    </Text>
  );
}

export function AccountEmail({ email, onChange }) {
  return (
    <View style={styles.accountEmail}>
      <Image
        source={require('../../public/email.png')}
        style={styles.fieldIcon}
        resizeMode="contain"
      />
      <Text style={styles.accountEmailText}>{email}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Change email"
        onPress={onChange}
        hitSlop={8}>
        <Text style={styles.switchAction}>Change</Text>
      </Pressable>
    </View>
  );
}
