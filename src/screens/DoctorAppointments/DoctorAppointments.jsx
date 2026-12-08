import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { EShifaLogo, ScreenContainer } from '../../shared/AuthComponents';
import { DoctorTabBar } from '../../shared/AppShell';
import { BackNavy } from '../../shared/icons';
import SearchIcon from '../../../public/icons/doctor2/search_navy.svg';
import ChevronDown from '../../../public/icons/doctor2/chevron_down_navy_14.svg';
import { s } from '../../theme/scale';
import styles from './DoctorAppointments.styles';

// Dummy data (replace with the appointments API).
const APPOINTMENTS = [
  {
    id: 'a1',
    name: 'Ayesha Bibi',
    condition: 'Kidney Patients',
    speciality: 'Nephrology',
    amount: 'Rs 500',
    favourite: true,
    avatar: require('../../../public/images/doctor2/patient_ayesha.png'),
  },
  {
    id: 'a2',
    name: 'Warner Smith',
    condition: 'BB Patient',
    speciality: 'Cardiology',
    amount: 'Rs 1000',
    favourite: false,
    avatar: require('../../../public/images/doctor2/patient_warner.png'),
  },
  {
    id: 'a3',
    name: 'Jack Henry',
    condition: 'Neurology patient',
    speciality: 'Neurology',
    amount: 'Rs 1000',
    favourite: true,
    avatar: require('../../../public/images/doctor2/patient_jack.png'),
  },
  {
    id: 'a4',
    name: 'Christian Pazano',
    condition: 'Orthopedic patient',
    speciality: 'Orthopedics',
    amount: 'Rs 1000',
    favourite: false,
    avatar: require('../../../public/images/doctor2/patient_christian.png'),
  },
];

const FILTERS = [
  { key: 'speciality', label: 'Speciality' },
  { key: 'symptoms', label: 'Symptoms' },
  { key: 'favourite', label: 'Favourite' },
];

// Figma: "Appointment" (415:679)
export default function DoctorAppointments({ navigation, params = {} }) {
  const [query, setQuery] = useState(params.query || '');
  const [filter, setFilter] = useState(null);

  const appointments = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = APPOINTMENTS.filter(item => item.name.toLowerCase().includes(q));
    if (filter === 'favourite') {
      list = list.filter(item => item.favourite);
    } else if (filter === 'speciality') {
      list = [...list].sort((a, b) => a.speciality.localeCompare(b.speciality));
    } else if (filter === 'symptoms') {
      list = [...list].sort((a, b) => a.condition.localeCompare(b.condition));
    }
    return list;
  }, [query, filter]);

  return (
    <ScreenContainer scroll={false}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={() => navigation?.goBack()}
          style={styles.headerLeft}>
          <BackNavy width={s(24)} height={s(21)} />
          <Text style={styles.title}>Appointment check</Text>
        </Pressable>
        <EShifaLogo width={s(56)} height={s(50)} />
      </View>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.search}>
          <SearchIcon />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name..."
            placeholderTextColor="#053F5C"
            style={styles.searchInput}
            returnKeyType="search"
            accessibilityLabel="Search by name"
          />
        </View>

        <View style={styles.divider} />
        <View style={styles.filters}>
          {FILTERS.map(item => {
            const selected = filter === item.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={`Filter by ${item.label}`}
                onPress={() => setFilter(selected ? null : item.key)}
                style={[styles.chip, selected && styles.chipSelected]}>
                <Text style={styles.chipText}>{item.label}</Text>
                <ChevronDown />
              </Pressable>
            );
          })}
        </View>
        <View style={[styles.divider, styles.dividerBottom]} />

        <View style={styles.list}>
          {appointments.map((item, index) => {
            const openChat = () =>
              navigation?.navigate('doctorChat', {
                name: item.name,
                avatar: item.avatar,
              });
            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Image source={item.avatar} style={styles.avatar} />
                  <View style={styles.patient}>
                    <Text numberOfLines={1} ellipsizeMode="tail" style={styles.name}>
                      {item.name}
                    </Text>
                    <Text numberOfLines={1} style={styles.condition}>
                      {item.condition}
                    </Text>
                  </View>
                  <View style={styles.amountBadge}>
                    <Text style={styles.amount}>{item.amount}</Text>
                    <Text style={styles.amountLabel}>Amount</Text>
                  </View>
                </View>
                <View style={styles.actions}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Chat with ${item.name}`}
                    onPress={openChat}
                    style={({ pressed }) => [
                      styles.action,
                      styles.actionOutline,
                      pressed && styles.pressed,
                    ]}>
                    <Text style={styles.actionOutlineText}>Chat</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`View prescription for ${item.name}`}
                    testID={index === 0 ? 'view-prescription' : undefined}
                    onPress={() =>
                      navigation?.navigate('doctorPrescription', {
                        patientName: item.name,
                      })
                    }
                    style={({ pressed }) => [
                      styles.action,
                      styles.actionPrimary,
                      pressed && styles.pressed,
                    ]}>
                    <Text numberOfLines={1} style={styles.actionPrimaryText}>
                      View Prescription
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
          {appointments.length === 0 ? (
            <Text style={styles.empty}>No appointments found.</Text>
          ) : null}
        </View>
      </ScrollView>
      <DoctorTabBar active="appointments" navigation={navigation} />
    </ScreenContainer>
  );
}
