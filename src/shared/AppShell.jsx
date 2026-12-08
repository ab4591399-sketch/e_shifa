import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import { ContainerBottomInset, EShifaLogo } from './AuthComponents';
import MenuIcon from '../../public/icons/shell/menu.svg';
import TabHome from '../../public/icons/shell/tab_home.svg';
import TabHistory from '../../public/icons/shell/tab_history.svg';
import TabCustomerCare from '../../public/icons/shell/tab_customer_care.svg';
import TabAccount from '../../public/icons/shell/tab_account.svg';
import ConsultStethoscope from '../../public/icons/shell/consult_stethoscope.svg';
import TabDashboard from '../../public/icons/shell/tab_dashboard.svg';
import TabCalendar from '../../public/icons/shell/tab_calendar.svg';
import TabChatBubble from '../../public/icons/shell/tab_chat_bubble.svg';
import TabEarnings from '../../public/icons/shell/tab_earnings.svg';
import styles, { tabTint } from './appShell.styles';

/**
 * Hamburger (left) + eShifa logo (right) row of the home screens
 * (Figma 115:811 / 389:464). Sits directly under the safe-area inset.
 */
export function MainHeader({
  onMenu,
  style,
  menuStyle,
  menuColor = colors.navy,
  logoVariant = 'color',
  logoWidth = 58,
  logoHeight = 50,
}) {
  return (
    <View style={[styles.header, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        testID="open-menu"
        hitSlop={14}
        onPress={onMenu}
        style={({ pressed }) => [styles.menu, menuStyle, pressed && styles.pressed]}>
        <MenuIcon color={menuColor} />
      </Pressable>
      <EShifaLogo variant={logoVariant} width={logoWidth} height={logoHeight} />
    </View>
  );
}

// Layout helpers: the Figma bars are not evenly spaced, so each tab has a
// fixed slot width and the gaps between slots are flex spacers whose weights
// are the Figma gaps (scales proportionally on other screen widths).
function Spacer({ flex }) {
  return <View style={{ flex }} />;
}

function TabItem({
  label,
  Icon,
  selected,
  onPress,
  slotStyle,
  iconBoxStyle,
  labelStyle,
  activeColor,
  idleColor,
}) {
  const tint = selected ? activeColor : idleColor;
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [slotStyle, pressed && styles.pressed]}>
      <View style={iconBoxStyle}>
        <Icon color={tint} />
      </View>
      <Text numberOfLines={1} style={[labelStyle, { color: tint }]}>
        {label}
      </Text>
    </Pressable>
  );
}

function useGo(navigation, active) {
  return (key, route) => () => {
    if (key !== active) {
      navigation?.navigate(route);
    }
  };
}

const PATIENT_TABS = {
  home: { label: 'Home', route: 'home', Icon: TabHome, width: 44 },
  history: { label: 'History', route: 'myConsultation', Icon: TabHistory, width: 44 },
  customerCare: {
    label: 'Customer Care',
    route: 'customerCare',
    Icon: TabCustomerCare,
    width: 80,
  },
  profile: { label: 'Profile', route: 'profile', Icon: TabAccount, width: 40 },
};

/** Patient bottom bar (Figma 126:517). Transparent: sits on the screen background. */
export function PatientTabBar({ active, navigation, style }) {
  const insets = useSafeAreaInsets();
  const containerInset = React.useContext(ContainerBottomInset);
  const go = useGo(navigation, active);
  const tab = key => {
    const t = PATIENT_TABS[key];
    return (
      <TabItem
        label={t.label}
        Icon={t.Icon}
        selected={active === key}
        onPress={go(key, t.route)}
        slotStyle={[styles.patientSlot, { minWidth: t.width }]}
        iconBoxStyle={styles.patientIconBox}
        labelStyle={styles.patientLabel}
        activeColor={tabTint.patientActive}
        idleColor={tabTint.patient}
      />
    );
  };
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.patientBar,
        {
          paddingBottom: insets.bottom + styles.patientBar.paddingBottom,
          marginBottom: -containerInset,
        },
        style,
      ]}>
      <Spacer flex={29.5} />
      {tab('home')}
      <Spacer flex={25} />
      {tab('history')}
      <Spacer flex={22.5} />
      <Pressable
        accessibilityRole="tab"
        accessibilityState={{ selected: active === 'consult' }}
        accessibilityLabel="Consult a doctor"
        testID="tab-consult"
        onPress={go('consult', 'doctorSpecialist')}
        style={({ pressed }) => [styles.consult, pressed && styles.pressed]}>
        <ConsultStethoscope />
      </Pressable>
      <Spacer flex={12} />
      {tab('customerCare')}
      <Spacer flex={20} />
      {tab('profile')}
      <Spacer flex={38} />
    </View>
  );
}

const DOCTOR_TABS = {
  home: { label: 'Home', route: 'doctorHome', Icon: TabDashboard, width: 40 },
  appointments: {
    label: 'Appointments',
    route: 'doctorAppointments',
    Icon: TabCalendar,
    width: 80,
  },
  earnings: { label: 'Earnings', route: 'doctorEarnings', Icon: TabEarnings, width: 52 },
  account: { label: 'Account', route: 'doctorAccount', Icon: TabAccount, width: 50 },
};

/** Doctor bottom bar (Figma 415:883): frosted strip with an upward shadow. */
export function DoctorTabBar({ active, navigation, style }) {
  const insets = useSafeAreaInsets();
  const containerInset = React.useContext(ContainerBottomInset);
  const go = useGo(navigation, active);
  const tab = key => {
    const t = DOCTOR_TABS[key];
    return (
      <TabItem
        label={t.label}
        Icon={t.Icon}
        selected={active === key}
        onPress={go(key, t.route)}
        slotStyle={[styles.doctorSlot, { minWidth: t.width }]}
        iconBoxStyle={styles.doctorIconBox}
        labelStyle={styles.doctorLabel}
        activeColor={tabTint.doctorActive}
        idleColor={tabTint.doctor}
      />
    );
  };
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.doctorBar,
        {
          paddingBottom: insets.bottom + styles.doctorBar.paddingBottom,
          marginBottom: -containerInset,
        },
        style,
      ]}>
      <Spacer flex={28} />
      {tab('home')}
      <Spacer flex={28} />
      {tab('appointments')}
      <Spacer flex={5} />
      <Pressable
        accessibilityRole="tab"
        accessibilityState={{ selected: active === 'chat' }}
        accessibilityLabel="Chats"
        testID="tab-chat"
        onPress={go('chat', 'doctorChats')}
        style={({ pressed }) => [styles.chat, pressed && styles.pressed]}>
        <TabChatBubble />
      </Pressable>
      <Spacer flex={16} />
      {tab('earnings')}
      <Spacer flex={24.5} />
      {tab('account')}
      <Spacer flex={38.5} />
    </View>
  );
}
