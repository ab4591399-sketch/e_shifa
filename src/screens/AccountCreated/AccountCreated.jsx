import React from 'react';
import { Text, View } from 'react-native';
import colors from '../../theme/colors';
import {
  EShifaLogo,
  GradientFill,
  PillButton,
  ScreenContainer,
  SheetHandle,
} from '../../shared/AuthComponents';
import { ArrowShortWhite, SuccessCheck } from '../../shared/icons';
import { s } from '../../theme/scale';
import styles, { headerGradient } from './AccountCreated.styles';

// Figma: "Screen 5 Account Created Success Fully"
export default function AccountCreated({ onContinue }) {
  return (
    <ScreenContainer statusBarColor={colors.white}>
      <View style={styles.header}>
        <View style={styles.headerGradient}>
          <GradientFill {...headerGradient} />
        </View>
        <EShifaLogo variant="white" width={s(170)} height={s(154)} style={styles.logo} />
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle}>
          <SheetHandle />
        </View>

        <View style={styles.body}>
          <View style={styles.checkRing}>
            <SuccessCheck width={s(112)} height={s(112)} />
          </View>
          <Text style={styles.title}>Account Created!</Text>
          <Text style={styles.message}>
            Your eShifa account is ready. Let’s get you connected with trusted
            doctors.
          </Text>
        </View>

        <PillButton
          title="Go to Dashboard"
          testID="go-to-dashboard"
          onPress={onContinue}
          style={styles.button}
          textStyle={styles.buttonText}
          rightIcon={<ArrowShortWhite />}
          rightIconStyle={styles.buttonIcon}
        />
      </View>
    </ScreenContainer>
  );
}
