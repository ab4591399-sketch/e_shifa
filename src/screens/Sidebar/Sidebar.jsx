import React from 'react';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AvatarPerson from '../../../public/icons/shell/avatar_person.svg';
import MenuHome from '../../../public/icons/shell/menu_home.svg';
import MenuStethoscope from '../../../public/icons/shell/menu_stethoscope.svg';
import MenuCalendar from '../../../public/icons/shell/menu_calendar.svg';
import MenuPeople from '../../../public/icons/shell/menu_people.svg';
import MenuBank from '../../../public/icons/shell/menu_bank.svg';
import MenuForum from '../../../public/icons/shell/menu_forum.svg';
import MenuSettings from '../../../public/icons/shell/menu_settings.svg';
import MenuTerms from '../../../public/icons/shell/menu_terms.svg';
import MenuPrivacy from '../../../public/icons/shell/menu_privacy.svg';
import MenuLogout from '../../../public/icons/shell/menu_logout.svg';
import styles from './Sidebar.styles';

// Dummy profile until the API is wired.
const PROFILE = { name: 'Muhammad Ramzan', username: '1231_@Eshifa' };

const MENU = [
  { key: 'home', label: 'Home', Icon: MenuHome, route: 'home' },
  { key: 'consultations', label: 'My Consultations', Icon: MenuStethoscope, route: 'myConsultation' },
  { key: 'requested', label: 'Requested Consultation', Icon: MenuCalendar, route: 'requestedConsultation' },
  { key: 'history', label: 'My Medical History', Icon: MenuPeople, route: 'medicalHistory' },
  { key: 'payment', label: 'Payment', Icon: MenuBank, route: 'paymentMethod' },
  { key: 'forum', label: 'Forum', Icon: MenuForum, route: 'forum' },
  { key: 'settings', label: 'Settings', Icon: MenuSettings, route: 'settings' },
  { key: 'terms', label: 'Terms & Conditions', Icon: MenuTerms, route: 'terms' },
  { key: 'privacy', label: 'Privacy Policy', Icon: MenuPrivacy, route: 'privacyPolicy' },
];

// Figma: "sidebar" (225:423) — patient navigation drawer over a dimmed screen.
export default function Sidebar({ navigation, params = {} }) {
  const insets = useSafeAreaInsets();
  const profile = { ...PROFILE, ...params.profile };

  const open = route => {
    if (route === 'home') {
      navigation.reset('home');
    } else {
      navigation.replace(route);
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <View style={[styles.drawer, { paddingTop: insets.top }]}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <AvatarPerson />
          </View>
          <View style={styles.profileCopy}>
            <Text numberOfLines={1} style={styles.name}>
              {profile.name}
            </Text>
            <Text numberOfLines={1} style={styles.username}>
              {profile.username}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Verify and Edit Profile"
              hitSlop={8}
              onPress={() => navigation.replace('editProfile')}>
              <Text style={styles.verify}>Verify and Edit Profile</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.panel}>
          <ScrollView
            contentContainerStyle={[
              styles.menu,
              { paddingBottom: insets.bottom + styles.menu.paddingBottom },
            ]}
            showsVerticalScrollIndicator={false}>
            {MENU.map(({ key, label, Icon, route }) => (
              <Pressable
                key={key}
                accessibilityRole="menuitem"
                accessibilityLabel={label}
                onPress={() => open(route)}
                style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
                <View style={styles.itemIcon}>
                  <Icon />
                </View>
                <Text style={styles.itemLabel}>{label}</Text>
              </Pressable>
            ))}
            <Pressable
              accessibilityRole="menuitem"
              accessibilityLabel="Logout"
              testID="sidebar-logout"
              onPress={() => navigation.navigate('logoutConfirm')}
              style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
              <View style={styles.itemIcon}>
                <MenuLogout />
              </View>
              <Text style={[styles.itemLabel, styles.logoutLabel]}>Logout</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close menu"
        testID="sidebar-close"
        onPress={() => navigation.goBack()}
        style={styles.scrim}
      />
    </View>
  );
}
