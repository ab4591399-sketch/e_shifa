import React from 'react';
import { Text, View } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { BackButton } from './AuthComponents';
import { BackArrowBlack, BackArrowNavy } from './icons';
import { createStyles } from '../theme/scale';

/**
 * "← Doctor Onboarding" header used across the doctor registration screens.
 * `bar` renders the frosted white app bar (License Verification / Availability).
 */
export default function DoctorHeader({
  title,
  onBack,
  bar = false,
  backgroundColor = 'rgba(255,255,255,0.85)',
  right,
  style,
}) {
  return (
    <View style={[bar ? [styles.bar, { backgroundColor }] : styles.plain, style]}>
      <View style={styles.left}>
        <BackButton onPress={onBack} style={styles.back}>
          {bar ? <BackArrowNavy /> : <BackArrowBlack />}
        </BackButton>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>
      {right}
    </View>
  );
}

const styles = createStyles({
  plain: {
    height: 44,
    marginTop: 11,
    marginLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bar: {
    height: 64,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0px 4px 20px -4px rgba(0,103,128,0.08)',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  back: {
    width: 44,
    height: 44,
    marginLeft: -4,
    marginRight: -4,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    maxWidth: 200,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.45,
  },
});
