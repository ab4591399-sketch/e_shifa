import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import colors from '../../theme/colors';
import { PillButton } from '../../shared/AuthComponents';
import { SettingsHeader, SettingsScreen } from '../../shared/SettingsComponents';
import styles from './Profile.styles';

// Dummy profile (replace with the signed-in user from the API).
const PROFILE = {
  name: 'Hina Fatima',
  email: 'fhina453@gmail.com',
  tagline: 'Small steps today, a healthier tomorrow.',
  photo: require('../../../public/images/settings/profile_photo.png'),
  personal: [
    ['Name', 'Hina Fatima'],
    ['Date of birth', '11-09-2004'],
    ['Gender', 'Female'],
  ],
  contact: [
    ['Phone number', '0300-0000000'],
    ['Email address', 'fhina453@gmail.com'],
  ],
};

function DetailGroup({ title, rows, style }) {
  return (
    <View style={style}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.groupRows}>
        {rows.map(([label, value]) => (
          <Text key={label} style={styles.detail}>
            {`${label}: ${value}`}
          </Text>
        ))}
      </View>
    </View>
  );
}

// Figma: "Profile" (My Profile)
export default function Profile({ navigation, params = {} }) {
  const profile = params.profile || PROFILE;

  return (
    <SettingsScreen
      navigation={navigation}
      backgroundColor={colors.white}
      tabBar={false}
      header={
        <SettingsHeader
          title="My Profile"
          onBack={() => navigation.goBack()}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          logoStyle={styles.logo}
        />
      }>
      <View style={styles.card}>
        <View style={styles.avatarRing}>
          <Image source={profile.photo} style={styles.avatar} />
        </View>
        <View style={styles.cardCopy}>
          <Text numberOfLines={1} style={styles.name}>
            {profile.name}
          </Text>
          <Text numberOfLines={1} style={styles.email}>
            {profile.email}
          </Text>
          <View style={styles.emailRule} />
          <Text style={styles.tagline}>{profile.tagline}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Edit Profile"
            testID="profile-edit"
            hitSlop={10}
            onPress={() => navigation.navigate('editProfile')}
            style={({ pressed }) => [styles.editButton, pressed && styles.pressed]}>
            <Text style={styles.editText}>Edit Profile</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Personal Information</Text>
      <DetailGroup
        title="Personal Details"
        rows={profile.personal}
        style={styles.personal}
      />
      <DetailGroup
        title="Contact Details"
        rows={profile.contact}
        style={styles.contact}
      />
      <View style={styles.divider} />

      <PillButton
        title="Check Medical History"
        testID="profile-medical-history"
        onPress={() => navigation.navigate('medicalHistory')}
        style={styles.cta}
      />
    </SettingsScreen>
  );
}
