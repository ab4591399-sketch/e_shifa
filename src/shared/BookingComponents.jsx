import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { BackButton, EShifaLogo } from './AuthComponents';
import StarFilled from '../../public/icons/booking/star_filled.svg';
import StarHalf from '../../public/icons/booking/star_half.svg';
import StarOutline from '../../public/icons/booking/star_outline.svg';
import { s } from '../theme/scale';
import styles from './bookingComponents.styles';

/**
 * Compact fixed top bar used by the patient booking screens:
 * back arrow + title (left) and the small eShifa logo (right), 60pt tall.
 */
export function BookingHeader({
  title,
  onBack,
  backIcon,
  titleStyle,
  logoVariant = 'color',
  style,
}) {
  return (
    <View style={[styles.header, style]}>
      <View style={styles.left}>
        <BackButton onPress={onBack} style={styles.back}>
          {backIcon}
        </BackButton>
        {title ? (
          <Text numberOfLines={1} style={[styles.title, titleStyle]}>
            {title}
          </Text>
        ) : null}
      </View>
      <EShifaLogo variant={logoVariant} width={s(56)} height={s(50)} />
    </View>
  );
}

/** Five stars: full, half (>= .5) and outline. */
export function StarRating({ rating, style }) {
  return (
    <View style={[styles.stars, style]}>
      {[0, 1, 2, 3, 4].map(i => {
        const value = rating - i;
        if (value >= 0.75) {
          return <StarFilled key={i} />;
        }
        if (value >= 0.25) {
          return <StarHalf key={i} />;
        }
        return <StarOutline key={i} />;
      })}
    </View>
  );
}

/** Horizontal text tabs (All / Pending / Accepted …). */
export function TextTabs({
  tabs,
  active,
  onChange,
  style,
  tabStyle,
  textStyle,
  activeTextStyle,
  renderIndicator,
}) {
  return (
    <View style={style}>
      {tabs.map(tab => {
        const selected = tab === active;
        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab}
            onPress={() => onChange(tab)}
            style={tabStyle}>
            <Text style={[textStyle, selected && activeTextStyle]}>{tab}</Text>
            {selected && renderIndicator ? renderIndicator() : null}
          </Pressable>
        );
      })}
    </View>
  );
}
