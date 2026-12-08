import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { PillButton, ScreenContainer } from '../../shared/AuthComponents';
import { DoctorTabBar } from '../../shared/AppShell';
import { DoctorPageHeader } from '../../shared/DoctorComponents';
import styles from './DoctorProfile.styles';

// Dummy data until the doctor profile API is wired in.
const DOCTOR = {
  name: 'Hina Fatima',
  email: 'fhina453@gmail.com',
  tagline: 'Healing with knowledge, caring with compassion.',
  photo: require('../../../public/images/doctor/profile_doctor.png'),
};

const SECTIONS = [
  {
    title: 'Personal Details',
    rows: [
      'Name: Hina Fatima',
      'Speciality: Cardiologist',
      'Experience: 23 years',
      'Gender: Female',
    ],
  },
  {
    title: 'Contact Details',
    rows: ['Phone number: 0300-0000000', 'Email address: fhina453@gmail.com'],
  },
];

// Figma: "Doctor Profile" (434:735) — "My Profile" with the doctor tab bar.
// Also rendered by the doctorAccount route (Account tab).
export default function DoctorProfile({ navigation, params = {} }) {
  const activeTab = params.activeTab || 'account';
  return (
    <ScreenContainer
      scroll={false}
      headerStyle={styles.headerBand}
      header={
        <DoctorPageHeader
          title="My Profile"
          onBack={() => navigation.goBack()}
        />
      }>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Image source={DOCTOR.photo} style={styles.photo} />
          <View style={styles.cardCopy}>
            <Text style={styles.name}>{DOCTOR.name}</Text>
            <Text style={styles.email}>{DOCTOR.email}</Text>
            <Text style={styles.tagline}>{DOCTOR.tagline}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit Profile"
              hitSlop={10}
              onPress={() => navigation.navigate('editProfile')}
              style={({ pressed }) => [
                styles.editButton,
                pressed && styles.pressed,
              ]}>
              <Text style={styles.editText}>Edit Profile</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Personal Information</Text>
        {SECTIONS.map((section, index) => (
          <View
            key={section.title}
            style={[styles.section, index > 0 && styles.sectionSpaced]}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.rows.map(row => (
              <Text key={row} style={styles.row}>
                {row}
              </Text>
            ))}
          </View>
        ))}
        <View style={styles.divider} />

        <PillButton
          title="Check Status"
          testID="doctor-profile-check-status"
          onPress={() => navigation.navigate('doctorCheckStatus')}
          style={styles.cta}
        />
      </ScrollView>
      <DoctorTabBar active={activeTab} navigation={navigation} />
    </ScreenContainer>
  );
}
