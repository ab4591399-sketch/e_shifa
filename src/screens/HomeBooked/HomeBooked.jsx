import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import {
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { MainHeader } from '../../shared/AppShell';
import SuccessTick from '../../../public/icons/shell/success_tick.svg';
import styles, { cardGradient, topShade } from './HomeBooked.styles';

// Figma: "Screen 4 Home" (215:396, Side Bar/Payment) — payment successful /
// appointment booked confirmation shown after paying for a consultation.
export default function HomeBooked({ navigation, params = {} }) {
  const insets = useSafeAreaInsets();
  const message =
    params.message || 'Your appointment has been booked\nsuccessfully!';

  return (
    <ScreenContainer
      backgroundColor={colors.navy}
      decorations={
        <View
          pointerEvents="none"
          style={[styles.topShade, { height: insets.top + styles.topShade.height }]}>
          <GradientFill {...topShade} />
        </View>
      }
      headerStyle={styles.headerBar}
      header={
        <MainHeader
          onMenu={() => navigation.openSidebar()}
          style={styles.header}
          menuStyle={styles.menu}
          menuColor={colors.lightBlue}
          logoVariant="white"
          logoWidth={52}
          logoHeight={47}
        />
      }>
      <View style={styles.stage}>
        <View style={styles.badge}>
          <SuccessTick />
        </View>
        <View style={styles.card}>
          <GradientFill {...cardGradient} radius={12} />
          <Text style={styles.title}>Payment Successful!</Text>
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>

      <PillButton
        title="Go to Dashboard"
        testID="go-to-dashboard"
        onPress={() => navigation.reset('home')}
        style={styles.cta}
        textStyle={styles.ctaText}
      />
    </ScreenContainer>
  );
}
