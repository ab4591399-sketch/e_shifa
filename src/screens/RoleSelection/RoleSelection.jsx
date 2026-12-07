import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Brand from '../../shared/Brand';
import styles from './RoleSelection.styles';

const roles = [
  {
    role: 'Patient',
    description: 'Find care and manage your health',
    image: require('../../../public/join_us_patient.png'),
  },
  {
    role: 'Doctor',
    description: 'Connect with patients and provide care',
    image: require('../../../public/join_us_doctor.png'),
  },
];

export default function RoleSelection({ onBack, onSelect }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>
        <Brand />
      </View>
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>WELCOME TO ESHIFA</Text>
        <Text style={styles.title}>How will you use eShifa?</Text>
        <Text style={styles.description}>
          Choose your role to get started with a care experience made for you.
        </Text>
      </View>
      <View style={styles.cards}>
        {roles.map(item => (
          <Pressable
            key={item.role}
            accessibilityRole="button"
            accessibilityLabel={`Continue as ${item.role}`}
            testID={`role-${item.role.toLowerCase()}`}
            onPress={() => onSelect(item.role)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <View style={styles.imageWrap}>
              <Image source={item.image} style={styles.image} resizeMode="contain" />
            </View>
            <View style={styles.cardCopy}>
              <View style={styles.titleRow}>
                <Text style={styles.roleTitle}>I’m a {item.role}</Text>
                <Text style={styles.arrow}>→</Text>
              </View>
              <Text style={styles.roleDescription}>{item.description}</Text>
            </View>
          </Pressable>
        ))}
      </View>
      <Text style={styles.footer}>Your information stays private and secure.</Text>
    </SafeAreaView>
  );
}
