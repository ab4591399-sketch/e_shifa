import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { GradientFill } from './AuthComponents';
import styles from './commerceComponents.styles';

/**
 * Light-blue fade behind the patient tab bar (white -> `color`), pinned to
 * the bottom of the screen. `height` is the Figma height of the fade.
 */
export function BottomFade({ height, color = '#A4E8F5', style }) {
  return (
    <View pointerEvents="none" style={[styles.bottomFade, { height }, style]}>
      <GradientFill
        stops={[
          [0, '#FFFFFF', 0],
          [1, color],
        ]}
      />
    </View>
  );
}

/**
 * Label + bordered input used by the payment forms. `icon` sits on the left,
 * `right` on the right. Extra TextInput props are passed through.
 */
export function FormField({
  label,
  icon,
  right,
  style,
  labelStyle,
  boxStyle,
  inputStyle,
  ...inputProps
}) {
  return (
    <View style={style}>
      {label ? <Text style={[styles.label, labelStyle]}>{label}</Text> : null}
      <View style={[styles.box, boxStyle]}>
        {icon ? <View style={styles.icon}>{icon}</View> : null}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor="#808080"
          style={[styles.input, inputStyle]}
          {...inputProps}
        />
        {right}
      </View>
    </View>
  );
}
