import React, { useId } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import colors from '../theme/colors';
import {
  BackArrow,
  SettingsHeader,
  SettingsScreen,
} from './SettingsComponents';
import styles, { cardGradient } from './settings2Components.styles';

/** Soft radial fill of the light-cyan cards (Notifications / Privacy & Security). */
function RadialFill({ stops = cardGradient }) {
  const id = `r${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Svg
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%">
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%">
          {stops.map(([offset, color]) => (
            <Stop key={offset} offset={offset} stopColor={color} />
          ))}
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/**
 * Light-cyan card row: blue icon tile, title + description, and a trailing
 * control (switch / chevron). Pressable when `onPress` is given.
 */
export function GlowCard({
  icon,
  title,
  description,
  right,
  onPress,
  style,
  titleStyle,
  descriptionStyle,
  accessibilityLabel,
  testID,
}) {
  const body = (
    <>
      <RadialFill />
      <View style={styles.iconTile}>{icon}</View>
      <View style={styles.cardCopy}>
        <Text style={[styles.cardTitle, titleStyle]}>{title}</Text>
        <Text style={[styles.cardDescription, descriptionStyle]}>
          {description}
        </Text>
      </View>
      {right}
    </>
  );
  if (!onPress) {
    return <View style={[styles.card, style]}>{body}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}>
      {body}
    </Pressable>
  );
}

/** Yellow pill switch with a navy knob. */
export function YellowSwitch({ value, onValueChange, accessibilityLabel, style }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      onPress={() => onValueChange(!value)}
      style={[styles.switchTrack, !value && styles.switchTrackOff, style]}>
      <View style={[styles.switchKnob, !value && styles.switchKnobOff]} />
    </Pressable>
  );
}

/**
 * Full-page form screen (Report a Problem / Change PIN / Password Enter):
 * settings header (back + title + logo), scrollable white body, no tab bar.
 * ScreenContainer keeps the body above the system nav bar and the keyboard.
 */
export function FormScreen({ navigation, title, children }) {
  return (
    <SettingsScreen
      navigation={navigation}
      tabBar={false}
      backgroundColor={colors.white}
      contentStyle={styles.formContent}
      header={
        <SettingsHeader
          title={title}
          onBack={() => navigation.goBack()}
          backIcon={<BackArrow />}
        />
      }>
      {children}
    </SettingsScreen>
  );
}
