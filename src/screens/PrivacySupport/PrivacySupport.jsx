import React, { useState } from 'react';
import { Image, View } from 'react-native';
import colors from '../../theme/colors';
import { GlowCard, YellowSwitch } from '../../shared/Settings2Components';
import {
  BackArrow,
  ChevronRightNavy,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import FingerprintIcon from '../../../public/icons/settings2/fingerprint.svg';
import TwoFactorIcon from '../../../public/icons/settings2/two_factor.svg';
import LockOpenIcon from '../../../public/icons/settings/lock_open.svg';
import ShieldLockIcon from '../../../public/icons/settings2/shield_lock.svg';
import { s } from '../../theme/scale';
import styles from './PrivacySupport.styles';

const LINKS = [
  {
    key: 'twoFactor',
    route: 'passwordEnter',
    params: {
      subtitle: 'Confirm your password to manage two-factor authentication',
    },
    title: 'Two-Factor Authentication',
    description: 'Active (SMS OTP & Authenticator)',
    icon: <TwoFactorIcon />,
  },
  {
    key: 'changePin',
    route: 'changePin',
    title: 'Change Pin',
    description: 'Update your app PIN for better security.',
    icon: <LockOpenIcon />,
  },
  {
    key: 'privacyPolicy',
    route: 'privacyPolicy',
    title: 'Privacy Policy',
    description: 'Read how we collect and protect\nyour personal data.',
    icon: <ShieldLockIcon />,
  },
];

// Figma: "Privacy & support" (253:1109) - titled "Privacy & Security".
export default function PrivacySupport({ navigation }) {
  const [biometric, setBiometric] = useState(true);

  return (
    <SettingsScreen
      navigation={navigation}
      backgroundColor={colors.white}
      header={
        <SettingsHeader
          title="Privacy & Security"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrow />}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          titleStyle={styles.title}
          logoWidth={73}
          logoHeight={63}
          logoStyle={styles.logo}
        />
      }>
      <View style={styles.list}>
        <GlowCard
          icon={<FingerprintIcon />}
          title="Biometric Unlock (Face ID / Touch ID)"
          description="Required to access prescriptions & vault"
          style={styles.card}
          titleStyle={styles.cardTitle}
          descriptionStyle={styles.cardDescription}
          right={
            <YellowSwitch
              value={biometric}
              onValueChange={setBiometric}
              accessibilityLabel="Biometric Unlock"
            />
          }
        />
        {LINKS.map(link => (
          <GlowCard
            key={link.key}
            icon={link.icon}
            title={link.title}
            description={link.description}
            style={[styles.card, link.key === 'privacyPolicy' && styles.tallCard]}
            titleStyle={styles.cardTitle}
            descriptionStyle={styles.cardDescription}
            testID={`privacy-${link.key}`}
            onPress={() => navigation.navigate(link.route, link.params)}
            right={
              <View style={styles.chevron}>
                <ChevronRightNavy width={s(11)} height={s(20)} />
              </View>
            }
          />
        ))}
      </View>

      <View style={styles.illustrationSlot}>
        <Image
          source={require('../../../public/images/settings2/privacy_security.png')}
          resizeMode="contain"
          style={styles.illustration}
        />
      </View>
    </SettingsScreen>
  );
}
