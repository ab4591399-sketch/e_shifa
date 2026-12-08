import React, { useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../theme/colors';
import {
  BackButton,
  PillButton,
  ScreenContainer,
  SheetHandle,
} from './AuthComponents';
import {
  ArrowShortWhite,
  BackBlack,
  CheckGreen,
  Reload,
  UnlockGrey,
} from './icons';
import styles from './passwordSheet.styles';
import EyeIcon from './EyeIcon';

/**
 * One password box. `kind="secret"`: unlock icon + show/hide eye (radius 8).
 * `kind="confirm"`: reload icon + green check when `valid` (radius 12).
 */
export function PasswordField({
  label,
  kind = 'secret',
  value,
  onChangeText,
  valid,
  labelStyle,
  style,
}) {
  const [visible, setVisible] = useState(false);
  const secret = kind === 'secret';

  return (
    <>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
      <View style={[styles.box, !secret && styles.boxConfirm, style]}>
        <View style={secret ? styles.unlockIcon : styles.reloadIcon}>
          {secret ? <UnlockGrey /> : <Reload />}
        </View>
        <TextInput
          accessibilityLabel={label.replace('*', '')}
          style={[styles.input, secret ? styles.secretInput : styles.confirmInput]}
          placeholder={secret ? '••••••••••' : 'MedSecure2024!'}
          placeholderTextColor={colors.grey}
          secureTextEntry={secret ? !visible : false}
          autoCapitalize="none"
          autoCorrect={false}
          value={value}
          onChangeText={onChangeText}
        />
        {secret ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            hitSlop={10}
            onPress={() => setVisible(v => !v)}
            style={styles.eyeIcon}>
            <EyeIcon visible={visible} />
          </Pressable>
        ) : valid ? (
          <View style={styles.checkIcon}>
            <CheckGreen />
          </View>
        ) : null}
      </View>
    </>
  );
}

/**
 * Dimmed backdrop (raster of the screen behind, from the design) with the
 * white password sheet on top: handle, back arrow, title, subtitle, fields, CTA.
 */
export function PasswordSheet({
  backdrop,
  backdropHeight,
  sheetTop,
  title,
  subtitle,
  onBack,
  children,
  ctaTitle,
  ctaTestID,
  onSubmit,
  ctaStyle,
}) {
  return (
    <ScreenContainer backgroundColor={colors.white} statusBarColor={colors.white}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close"
        onPress={onBack}
        style={[styles.backdrop, { height: backdropHeight }]}>
        <Image source={backdrop} style={[styles.backdropImage, { height: backdropHeight }]} />
      </Pressable>

      <View style={[styles.sheet, { marginTop: sheetTop }]}>
        <View style={styles.handle}>
          <SheetHandle />
        </View>
        <BackButton onPress={onBack} style={styles.back}>
          <BackBlack />
        </BackButton>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        {children}

        <PillButton
          title={ctaTitle}
          testID={ctaTestID}
          onPress={onSubmit}
          style={[styles.cta, ctaStyle]}
          textStyle={styles.ctaText}
          rightIcon={<ArrowShortWhite />}
          rightIconStyle={styles.ctaIcon}
        />
      </View>
    </ScreenContainer>
  );
}
