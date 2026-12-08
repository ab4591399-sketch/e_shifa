import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { ScreenContainer } from '../../shared/AuthComponents';
import { DoctorTabBar, MainHeader } from '../../shared/AppShell';
import VerifiedBadge from '../../../public/icons/doctor/verified_badge.svg';
import SearchIcon from '../../../public/icons/doctor/search.svg';
import ChevronRightYellow from '../../../public/icons/doctor/chevron_right_yellow.svg';
import ChatBubble from '../../../public/icons/doctor/chat_bubble.svg';
import { s } from '../../theme/scale';
import styles, { screenGradient } from './DoctorHome.styles';

// Dummy data until the doctor profile API is wired in.
const DOCTOR = {
  name: 'Dr. Ayesha Malik',
  subtitle: 'Consultant Cardiologist • eShifa Applicant',
};

const CARDS = [
  {
    key: 'appointments',
    title: 'View\nAppointment',
    subtitle: 'Preview Queue',
    cta: 'View Now',
    route: 'doctorAppointments',
    photo: require('../../../public/images/doctor/home_appointment_doctor.png'),
  },
  {
    key: 'status',
    title: 'Check Status',
    cta: 'Click to Check',
    route: 'doctorCheckStatus',
    photo: require('../../../public/images/doctor/home_status_doctor.png'),
  },
];

// Figma: "Doctor Home" (380:1055)
export default function DoctorHome({ navigation }) {
  return (
    <ScreenContainer gradient={screenGradient} scroll={false}>
      <MainHeader onMenu={() => navigation.openSidebar()} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{DOCTOR.name}</Text>
            <VerifiedBadge width={s(16.5)} height={s(15.75)} />
          </View>
          <Text style={styles.subtitle}>{DOCTOR.subtitle}</Text>
        </View>

        <Pressable
          accessibilityRole="search"
          accessibilityLabel="Search appointments, patients, EHR"
          onPress={() => navigation.navigate('doctorAppointments')}
          style={({ pressed }) => [styles.search, pressed && styles.pressed]}>
          <SearchIcon width={s(16.5)} height={s(16.5)} />
          <Text numberOfLines={1} style={styles.searchText}>
            Search appointments, patients, EHR...
          </Text>
        </Pressable>

        <View style={styles.cardRow}>
          {CARDS.map((card, index) => (
            <Pressable
              key={card.key}
              accessibilityRole="button"
              accessibilityLabel={card.title.replace('\n', ' ')}
              testID={index === 0 ? 'doctor-home-view-appointment' : undefined}
              onPress={() => navigation.navigate(card.route)}
              style={({ pressed }) => [
                styles.card,
                index === 0 ? styles.cardPrimary : styles.cardSecondary,
                pressed && styles.pressed,
              ]}>
              <Image source={card.photo} style={styles.photo} />
              <Text style={styles.cardTitle}>{card.title}</Text>
              {card.subtitle ? (
                <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
              ) : null}
              <View style={styles.ctaRow}>
                <Text style={styles.ctaText}>{card.cta}</Text>
                <ChevronRightYellow width={s(5)} height={s(8)} />
              </View>
            </Pressable>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Chat with Patients"
          onPress={() => navigation.navigate('doctorChats')}
          style={({ pressed }) => [styles.chatCard, pressed && styles.pressed]}>
          <ChatBubble width={s(51)} height={s(54)} style={styles.chatIcon} />
          <View style={styles.chatCopy}>
            <Text style={styles.chatTitle}>Chat with Patients</Text>
            <Text style={styles.chatBody}>
              Communicate securely with your patients online.
            </Text>
          </View>
        </Pressable>
      </ScrollView>
      <DoctorTabBar active="home" navigation={navigation} />
    </ScreenContainer>
  );
}
