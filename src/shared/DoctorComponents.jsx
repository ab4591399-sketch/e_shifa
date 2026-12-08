import React from 'react';
import { Text, View } from 'react-native';
import { BackButton, EShifaLogo } from './AuthComponents';
import { BackArrowBlack } from './icons';
import { s } from '../theme/scale';
import styles from './doctorComponents.styles';

/**
 * Compact fixed app bar "← Title ........ logo" used on the doctor
 * Earnings / Profile screens. Render it OUTSIDE the screen's ScrollView.
 */
export function DoctorPageHeader({ title, onBack, style }) {
  return (
    <View style={[styles.header, style]}>
      <View style={styles.left}>
        <BackButton onPress={onBack} style={styles.back}>
          <BackArrowBlack width={s(20)} height={s(20)} />
        </BackButton>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>
      <EShifaLogo width={s(56)} height={s(50)} />
    </View>
  );
}
