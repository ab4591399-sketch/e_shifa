import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { EShifaLogo, ScreenContainer } from './AuthComponents';
import { DoctorTabBar, PatientTabBar } from './AppShell';
import { s } from '../theme/scale';
import BackArrow from '../../public/icons/settings/back_arrow.svg';
import ChevronRightNavy from '../../public/icons/settings/chevron_right_navy.svg';
import ChevronRightWhite from '../../public/icons/settings/chevron_right_white.svg';
import styles, { SETTINGS_BG } from './settingsComponents.styles';

export { BackArrow, ChevronRightNavy, ChevronRightWhite, SETTINGS_BG };

/**
 * Light-cyan header band used on every settings screen:
 * "←  Title" on the left, eShifa colour logo on the right.
 * Defaults match the "Languages" frame (band 91 tall, 3 below the status bar);
 * override per screen with `style`, `titleStyle`, `backStyle`, `logoStyle`.
 * `children` render behind the row (e.g. an inner colour band).
 */
export function SettingsHeader({
  title,
  onBack,
  backIcon,
  style,
  rowStyle,
  titleStyle,
  backStyle,
  logoStyle,
  logoWidth = 60.46,
  logoHeight = 51.56,
  children,
}) {
  return (
    <View style={[styles.header, style]}>
      {children}
      <View style={[styles.headerRow, rowStyle]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          testID="go-back"
          hitSlop={12}
          onPress={onBack}
          style={({ pressed }) => [
            styles.back,
            backStyle,
            pressed && styles.pressed,
          ]}>
          {backIcon || <BackArrow />}
        </Pressable>
        <Text numberOfLines={1} style={[styles.title, titleStyle]}>
          {title}
        </Text>
      </View>
      <EShifaLogo
        width={s(logoWidth)}
        height={s(logoHeight)}
        style={[styles.logo, logoStyle]}
      />
    </View>
  );
}

/** Bottom bar for the current role (settings are shared by both roles). */
export function SettingsTabBar({ navigation }) {
  return navigation?.role === 'Doctor' ? (
    <DoctorTabBar active="account" navigation={navigation} />
  ) : (
    <PatientTabBar active="profile" navigation={navigation} />
  );
}

/**
 * Settings screen shell: background, scrollable body, and the role's tab bar
 * fixed at the bottom (outside the scroll view). `tabBar={false}` hides it.
 */
export function SettingsScreen({
  navigation,
  children,
  header,
  backgroundColor = SETTINGS_BG,
  tabBar = true,
  contentStyle,
}) {
  return (
    <ScreenContainer backgroundColor={backgroundColor} scroll={false}>
      {header}
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scrollContent, contentStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
      {tabBar ? <SettingsTabBar navigation={navigation} /> : null}
    </ScreenContainer>
  );
}

/** Radio indicator used on the navy option lists (yellow dot when selected). */
export function RadioDot({ selected }) {
  return (
    <View style={styles.radio}>
      <View style={[styles.radioDot, selected && styles.radioDotSelected]} />
    </View>
  );
}

/**
 * Navy rounded list with thin separators (Languages / Theme / Font Size /
 * Help & Support). Each item: { key, label, icon?, onPress, selected?, right? }.
 * `mode="radio"` shows a RadioDot, `mode="link"` a white chevron.
 */
export function NavyList({ items, mode = 'link', style, rowStyle, labelStyle }) {
  return (
    <View style={[styles.navyList, style]}>
      {items.map((item, index) => (
        <Pressable
          key={item.key}
          accessibilityRole={mode === 'radio' ? 'radio' : 'button'}
          accessibilityState={
            mode === 'radio' ? { selected: !!item.selected } : undefined
          }
          accessibilityLabel={item.label}
          testID={item.testID}
          onPress={item.onPress}
          style={({ pressed }) => [
            styles.navyRow,
            index > 0 && styles.navySeparator,
            rowStyle,
            pressed && styles.pressed,
          ]}>
          {item.icon ? <View style={styles.navyIcon}>{item.icon}</View> : null}
          <Text style={[styles.navyLabel, labelStyle]}>{item.label}</Text>
          {item.right ||
            (mode === 'radio' ? (
              <RadioDot selected={item.selected} />
            ) : (
              <ChevronRightWhite />
            ))}
        </Pressable>
      ))}
    </View>
  );
}

/**
 * White elevated card row: icon, label, navy chevron (Settings screen).
 */
export function SettingsCardRow({ icon, label, onPress, style, testID }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [styles.cardRow, style, pressed && styles.pressed]}>
      <View style={styles.cardIcon}>{icon}</View>
      <Text style={styles.cardLabel}>{label}</Text>
      <ChevronRightNavy />
    </Pressable>
  );
}
