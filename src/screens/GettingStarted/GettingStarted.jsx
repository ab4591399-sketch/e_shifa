import React from 'react';
import { Text, View } from 'react-native';
import {
  CroppedImage,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { ArrowRightWhite, SignIn } from '../../shared/icons';
import styles, { welcomeGradient, heroCrop } from './GettingStarted.styles';

// Figma: "01. Welcome / Onboarding Screen"
export default function GettingStarted({ onGetStarted, onSignIn }) {
  return (
    <ScreenContainer gradient={welcomeGradient} scroll={false}>
      <View style={styles.copy}>
        <Text style={styles.title}>{'Care Beyond\nBoundaries'}</Text>
        <Text style={styles.description}>
          Quality healthcare made simple, accessible, and convenient through
          virtual consultations with trusted healthcare professionals.
        </Text>
      </View>

      {/* The doctor photo fills whatever height is left between copy and buttons. */}
      <View style={styles.heroArea}>
        <CroppedImage
          source={require('../../../public/images/welcome_doctor.png')}
          crop={heroCrop}
          style={styles.hero}
        />
      </View>

      <View style={styles.actions}>
        <PillButton
          title="Get Started"
          testID="get-started"
          onPress={onGetStarted}
          style={styles.primary}
          textStyle={styles.primaryText}
          rightIcon={<ArrowRightWhite />}
        />
        <PillButton
          title="I already have an account"
          testID="already-have-account"
          onPress={onSignIn}
          style={styles.secondary}
          textStyle={styles.secondaryText}
          rightIcon={<SignIn />}
        />
      </View>
    </ScreenContainer>
  );
}
