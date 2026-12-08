import React from 'react';
import { Text } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  ScreenContainer,
} from '../../shared/AuthComponents';
import BackArrowWhite from '../../../public/icons/settings2/back_arrow_white.svg';
import { s } from '../../theme/scale';
import styles, { DARK_BG } from './AppInfo.styles';

// Dummy build info until it is read from the native app version.
const APP_INFO = { name: 'eSHIFA', version: '1.0.0.0', copyright: '@ 2026 eShifa' };

// Figma: "App info" (253:1773)
export default function AppInfo({ navigation }) {
  return (
    <ScreenContainer
      backgroundColor={DARK_BG}
      headerStyle={styles.topBar}
      header={
        <BackButton onPress={() => navigation.goBack()} style={styles.back}>
          <BackArrowWhite width={s(22)} height={s(22)} />
        </BackButton>
      }>
      <Text style={styles.name}>{APP_INFO.name}</Text>
      <Text style={styles.meta}>Version {APP_INFO.version}</Text>
      <EShifaLogo variant="white" width={s(266)} height={s(241)} style={styles.logo} />
      <Text style={[styles.meta, styles.copyright]}>{APP_INFO.copyright}</Text>
    </ScreenContainer>
  );
}
