import React from 'react';
import { Image, Text, View } from 'react-native';
import {
  CroppedImage,
  EShifaLogo,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import {
  RoleUnderline,
  RoleWaveBottom,
  RoleWaveTop,
} from '../../shared/icons';
import styles, { roleGradient, patientCrop } from './RoleSelection.styles';

// Figma: "Role Based Screen"
export default function RoleSelection({ onSelect }) {
  return (
    <ScreenContainer
      gradient={roleGradient}
      decorations={
        <>
          <View style={styles.waveTop} pointerEvents="none">
            <RoleWaveTop />
          </View>
          <View style={styles.waveBottom} pointerEvents="none">
            <RoleWaveBottom />
          </View>
        </>
      }>
      <View style={styles.header}>
        <Text style={styles.title}>{'Join\nUs!'}</Text>
        <View style={styles.underline}>
          <RoleUnderline />
        </View>
        <EShifaLogo width={155.39} height={132.51} style={styles.logo} />
      </View>

      <CroppedImage
        source={require('../../../public/images/role_patient.png')}
        crop={patientCrop}
        style={[styles.photo, styles.patientPhoto]}
      />
      <PillButton
        title="Join Us as a Patient"
        accessibilityLabel="Continue as Patient"
        testID="role-patient"
        onPress={() => onSelect('Patient')}
        inline
        style={styles.button}
        textStyle={styles.buttonText}
      />

      <View style={[styles.photo, styles.doctorPhoto]}>
        <Image
          source={require('../../../public/images/role_doctor.png')}
          style={styles.doctorImage}
          resizeMode="cover"
        />
      </View>
      <PillButton
        title="Join Us as a Doctor"
        accessibilityLabel="Continue as Doctor"
        testID="role-doctor"
        onPress={() => onSelect('Doctor')}
        inline
        style={[styles.button, styles.lastButton]}
        textStyle={styles.buttonText}
      />
    </ScreenContainer>
  );
}
