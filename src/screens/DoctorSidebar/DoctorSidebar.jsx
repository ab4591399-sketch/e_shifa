import React, { useState } from 'react';
import { Modal, Pressable, StatusBar, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PersonBlack from '../../../public/icons/doctor/person_black.svg';
import HomeBlack from '../../../public/icons/doctor/home_black.svg';
import StethoscopeBlack from '../../../public/icons/doctor/stethoscope_black.svg';
import ChatBlack from '../../../public/icons/doctor/chat_black.svg';
import CoinBlack from '../../../public/icons/doctor/coin_black.svg';
import LogoutBlack from '../../../public/icons/doctor/logout_black.svg';
import { s } from '../../theme/scale';
import styles from './DoctorSidebar.styles';

// Dummy data until the doctor profile API is wired in.
const DOCTOR = { name: 'Jorden Henry', handle: '1231_@Eshifa' };

const ITEMS = [
  { key: 'home', label: 'Home', Icon: HomeBlack, route: 'doctorHome' },
  {
    key: 'appointments',
    label: 'Appointments',
    Icon: StethoscopeBlack,
    route: 'doctorAppointments',
  },
  { key: 'chat', label: 'Chat', Icon: ChatBlack, route: 'doctorChats' },
  { key: 'earning', label: 'Earning', Icon: CoinBlack, route: 'doctorEarnings' },
  { key: 'logout', label: 'Logout', Icon: LogoutBlack },
];

// Figma: "Doctor Profile" (395:355) drawer + "Sidebar > Logout" (423:1447) confirmation.
export default function DoctorSidebar({ navigation }) {
  const insets = useSafeAreaInsets();
  const [confirmLogout, setConfirmLogout] = useState(false);

  const open = item => {
    if (item.key === 'logout') {
      setConfirmLogout(true);
    } else if (item.route === 'doctorHome') {
      navigation.reset('doctorHome');
    } else {
      navigation.replace(item.route);
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <View style={[styles.drawer, { paddingTop: insets.top }]}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <PersonBlack />
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.name}>{DOCTOR.name}</Text>
            <Text style={styles.handle}>{DOCTOR.handle}</Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel="Verify and Edit Profile"
              hitSlop={8}
              onPress={() => navigation.replace('doctorProfile')}>
              <Text style={styles.verify}>Verify and Edit Profile</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.panel, { paddingBottom: insets.bottom }]}>
          {ITEMS.map(item => (
            <Pressable
              key={item.key}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              testID={item.key === 'logout' ? 'doctor-sidebar-logout' : undefined}
              onPress={() => open(item)}
              style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
              <View style={styles.itemIcon}>
                <item.Icon width={s(24)} height={s(24)} />
              </View>
              <Text
                style={[
                  styles.itemLabel,
                  item.key === 'logout' && styles.logoutLabel,
                ]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close menu"
        onPress={() => navigation.goBack()}
        style={styles.backdrop}
      />

      <Modal
        transparent
        visible={confirmLogout}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setConfirmLogout(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Are you sure?</Text>
            <Text style={styles.dialogBody}>
              {'Your session on this device will end after\nlogging out.'}
            </Text>
            <View style={styles.dialogActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cancel"
                hitSlop={10}
                onPress={() => setConfirmLogout(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Okay"
                testID="doctor-logout-confirm"
                onPress={() => {
                  setConfirmLogout(false);
                  navigation.logout();
                }}
                style={({ pressed }) => [
                  styles.okayButton,
                  pressed && styles.pressed,
                ]}>
                <Text style={styles.okayText}>Okay</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
