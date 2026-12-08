import React from 'react';
import { Pressable, Text, View } from 'react-native';
import colors from '../../theme/colors';
import { s } from '../../theme/scale';
import {
  SettingsCardRow,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import BackArrowNavy from '../../../public/icons/settings/back_arrow_navy.svg';
import AvatarPerson from '../../../public/icons/settings/avatar_person.svg';
import BellIcon from '../../../public/icons/settings/bell.svg';
import LockOpenIcon from '../../../public/icons/settings/lock_open.svg';
import TuneIcon from '../../../public/icons/settings/tune.svg';
import CardIcon from '../../../public/icons/settings/credit_card.svg';
import InfoIcon from '../../../public/icons/settings/info.svg';
import ChevronRightLight from '../../../public/icons/settings/chevron_right_light.svg';
import styles from './Settings.styles';

// Dummy account shown in the profile card (replace with the signed-in user).
const ACCOUNT = { name: 'eSHIFA', email: 'ramzan@gmail.com' };

const ROWS = [
  { key: 'notifications', label: 'Notifications', icon: <BellIcon />, route: 'notifications' },
  { key: 'privacy', label: 'Privacy & Security', icon: <LockOpenIcon />, route: 'privacySupport' },
  { key: 'preferences', label: 'App Preferences', icon: <TuneIcon />, route: 'appPreferences' },
  { key: 'payment', label: 'Payment', icon: <CardIcon />, route: 'paymentMethod' },
  { key: 'support', label: 'Support & About', icon: <InfoIcon />, route: 'helpSupport' },
];

// Figma: "Sidebar > Settings"
export default function Settings({ navigation, params = {} }) {
  const account = params.account || ACCOUNT;

  return (
    <SettingsScreen
      navigation={navigation}
      backgroundColor={colors.white}
      header={
        <SettingsHeader
          title="Settings"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrowNavy />}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          titleStyle={styles.title}
          logoWidth={70.89}
          logoHeight={60.45}
          logoStyle={styles.logo}
        />
      }>
      <Text style={styles.sectionTitle}>Account &amp; Profile</Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        testID="settings-profile"
        onPress={() => navigation.navigate('profile')}
        style={({ pressed }) => [styles.account, pressed && styles.pressed]}>
        <View style={styles.avatar}>
          <AvatarPerson width={s(27)} height={s(32)} />
        </View>
        <View style={styles.accountCopy}>
          <Text numberOfLines={1} style={styles.accountName}>
            {account.name}
          </Text>
          <Text numberOfLines={1} style={styles.accountEmail}>
            {account.email}
          </Text>
        </View>
        <ChevronRightLight width={s(9)} height={s(15)} />
      </Pressable>

      <View style={styles.rows}>
        {ROWS.map(row => (
          <SettingsCardRow
            key={row.key}
            icon={row.icon}
            label={row.label}
            testID={`settings-${row.key}`}
            onPress={() => navigation.navigate(row.route)}
          />
        ))}
      </View>
    </SettingsScreen>
  );
}
