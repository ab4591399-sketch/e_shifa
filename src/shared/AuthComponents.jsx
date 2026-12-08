import React, { useId } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import styles from './authComponents.styles';
import { s } from '../theme/scale';

const logoSources = {
  color: require('../../public/images/logo_color.png'),
  white: require('../../public/images/logo_white.png'),
};

// Crop windows copied from the Figma image fills of each logo variant.
const logoCrops = {
  color: { width: '168.74%', height: '197.89%', left: '-34.54%', top: '-49.23%' },
  white: { width: '162.77%', height: '180%', left: '-32.45%', top: '-38.82%' },
};

/**
 * Full-size linear gradient. `stops` is a list of [offset, color, opacity?].
 * Direction defaults to top -> bottom (x1,y1 -> x2,y2 in 0..1 space).
 */
export function GradientFill({
  stops,
  x1 = 0,
  y1 = 0,
  x2 = 0,
  y2 = 1,
  radius = 0,
  style,
}) {
  const id = `g${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Svg
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, style]}
      width="100%"
      height="100%">
      <Defs>
        <LinearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
          {stops.map(([offset, color, opacity = 1]) => (
            <Stop
              key={`${offset}-${color}`}
              offset={offset}
              stopColor={color}
              stopOpacity={opacity}
            />
          ))}
        </LinearGradient>
      </Defs>
      <Rect
        width="100%"
        height="100%"
        rx={radius}
        ry={radius}
        fill={`url(#${id})`}
      />
    </Svg>
  );
}

/** True for colours dark enough to need white status-bar icons. */
export function isDarkColor(color) {
  if (!color || color === 'transparent') return false;
  let r;
  let g;
  let b;
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
  const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(color);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, c => c + c) : hex[1];
    r = parseInt(h.slice(0, 2), 16);
    g = parseInt(h.slice(2, 4), 16);
    b = parseInt(h.slice(4, 6), 16);
  } else if (rgb) {
    [r, g, b] = rgb.slice(1, 4).map(Number);
  } else {
    return /^(black|navy)$/i.test(color);
  }
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

/**
 * Bottom safe-area padding the enclosing ScreenContainer already applies.
 * Tab bars read it so they can extend to the screen edge instead of adding a
 * second inset on top.
 */
export const ContainerBottomInset = React.createContext(0);

/**
 * Screen shell: background (colour or gradient), decorations behind the
 * content, a scrollable keyboard-aware body padded by the safe area, and a
 * solid status-bar strip.
 *
 * `header` is rendered fixed above the scrolling body (it never scrolls away).
 * `headerStyle` styles the fixed header band (e.g. its background colour).
 */
export function ScreenContainer({
  children,
  backgroundColor = '#FFFFFF',
  gradient,
  decorations,
  statusBarColor,
  scroll = true,
  contentStyle,
  header,
  headerStyle,
  barStyle,
}) {
  const insets = useSafeAreaInsets();
  const headerColor = StyleSheet.flatten(headerStyle)?.backgroundColor;
  const topColor =
    (headerColor !== 'transparent' ? headerColor : null) ??
    statusBarColor ??
    (gradient ? gradient.stops[0][1] : backgroundColor);
  const resolvedBarStyle =
    barStyle ?? (isDarkColor(topColor) ? 'light-content' : 'dark-content');
  const bottom = insets.bottom + (scroll ? s(16) : 0);
  const padding = {
    paddingTop: header ? 0 : insets.top,
    paddingBottom: bottom,
  };
  // Keep scrolled content from showing through the status bar. Screens with a
  // full-bleed gradient keep it visible unless they ask for a strip.
  const strip =
    statusBarColor ??
    (gradient || backgroundColor === 'transparent' ? null : backgroundColor);

  return (
    <View style={[styles.screen, { backgroundColor }]}>
      <StatusBar
        barStyle={resolvedBarStyle}
        backgroundColor="transparent"
        translucent
      />
      {gradient ? <GradientFill {...gradient} /> : null}
      {decorations}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {header ? (
          <View style={[styles.fixedHeader, { paddingTop: insets.top }, headerStyle]}>
            {header}
          </View>
        ) : null}
        <ContainerBottomInset.Provider value={scroll ? 0 : insets.bottom}>
          {scroll ? (
            <ScrollView
              style={styles.flex}
              contentContainerStyle={[styles.scrollContent, padding, contentStyle]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              {children}
            </ScrollView>
          ) : (
            <View style={[styles.flex, padding, contentStyle]}>{children}</View>
          )}
        </ContainerBottomInset.Provider>
      </KeyboardAvoidingView>
      {strip && !header ? (
        <View
          pointerEvents="none"
          style={[styles.statusBar, { height: insets.top, backgroundColor: strip }]}
        />
      ) : null}
    </View>
  );
}

/** Image shown through a fixed-size window, like a Figma "crop" image fill. */
export function CroppedImage({ source, crop, style, imageStyle }) {
  return (
    <View style={[styles.cropWindow, style]}>
      <Image
        source={source}
        resizeMode="stretch"
        style={[styles.cropImage, crop, imageStyle]}
      />
    </View>
  );
}

/** eShifa logo. `color` = cyan/yellow mark, `white` = light mark for dark backgrounds. */
export function EShifaLogo({ variant = 'color', width, height, style }) {
  return (
    <CroppedImage
      source={logoSources[variant]}
      crop={logoCrops[variant]}
      style={[
        { width, height },
        variant === 'color' && styles.logoTilt,
        style,
      ]}
    />
  );
}

export function BackButton({ onPress, children, style }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      testID="go-back"
      hitSlop={12}
      onPress={onPress}
      style={({ pressed }) => [style, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

// Visual properties every CTA shares; screens may only position/size-wrap them.
const BUTTON_VISUAL_KEYS = [
  'height', 'minHeight', 'maxHeight', 'borderRadius', 'backgroundColor',
  'borderWidth', 'borderColor', 'paddingVertical', 'paddingHorizontal',
  'padding', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom',
  'boxShadow', 'gap', 'justifyContent', 'alignItems', 'flexDirection',
];
// Layout keys dropped so every standalone CTA has the same width.
const BUTTON_LAYOUT_KEYS = [
  'width', 'minWidth', 'maxWidth', 'marginLeft', 'marginRight',
  'marginHorizontal', 'marginStart', 'marginEnd', 'left', 'right', 'alignSelf',
];
const TEXT_VISUAL_KEYS = [
  'fontSize', 'fontFamily', 'fontWeight', 'color', 'lineHeight',
  'letterSpacing', 'textTransform',
];

const omit = (style, keys) => {
  const flat = { ...StyleSheet.flatten(style) };
  keys.forEach(key => delete flat[key]);
  return flat;
};

const isWhiteish = value =>
  !value ||
  value === 'transparent' ||
  /^(white|#fff|#ffffff)$/i.test(String(value)) ||
  /^rgba?\(\s*255\s*,\s*255\s*,\s*255/i.test(String(value));

/**
 * The app's one CTA style: 52pt pill, Poppins SemiBold 16.
 * - primary (default): navy fill, white text
 * - secondary: white fill, navy border + text
 * - light: white fill, navy text (for dark backgrounds)
 * When no variant is given it is inferred from the caller's old colours, so
 * every existing button picks up the shared look.
 */
export function PillButton({
  title,
  onPress,
  style,
  textStyle,
  leftIcon,
  leftIconStyle,
  rightIcon,
  rightIconStyle,
  testID,
  accessibilityLabel,
  variant,
  disabled,
  inline = false,
}) {
  const callerStyle = StyleSheet.flatten(style) || {};
  const callerText = StyleSheet.flatten(textStyle) || {};
  const kind =
    variant ||
    (callerStyle.backgroundColor && isWhiteish(callerStyle.backgroundColor)
      ? isWhiteish(callerText.color) && callerText.color
        ? 'light'
        : 'secondary'
      : 'primary');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: !!disabled }}
      testID={testID}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        styles[`pill_${kind}`],
        inline
          ? omit(style, BUTTON_VISUAL_KEYS)
          : [omit(style, [...BUTTON_VISUAL_KEYS, ...BUTTON_LAYOUT_KEYS]), styles.pillBlock],
        (pressed || disabled) && styles.pressed,
      ]}>
      {leftIcon ? <View style={leftIconStyle && omit(leftIconStyle, ['position', 'left', 'right', 'top'])}>{leftIcon}</View> : null}
      <Text
        numberOfLines={1}
        style={[
          omit(textStyle, TEXT_VISUAL_KEYS),
          styles.pillText,
          kind !== 'primary' && styles.pillTextDark,
        ]}>
        {title}
      </Text>
      {rightIcon ? <View style={rightIconStyle && omit(rightIconStyle, ['position', 'left', 'right', 'top'])}>{rightIcon}</View> : null}
    </Pressable>
  );
}

/** "──── or ────" separator used on the login screens. */
export function OrDivider({ style, lineStyle }) {
  return (
    <View style={[styles.orRow, style]}>
      <View style={[styles.orLine, lineStyle]} />
      <Text style={styles.orText}>or</Text>
      <View style={[styles.orLine, lineStyle]} />
    </View>
  );
}

/** Bottom-sheet handle + optional back arrow used on the dark-header screens. */
export function SheetHandle() {
  return <View style={styles.sheetHandle} />;
}
