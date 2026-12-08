import React, { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { ScreenContainer } from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { BookingHeader } from '../../shared/BookingComponents';
import { BackArrowNavy } from '../../shared/icons';
import PlusWhite from '../../../public/icons/booking/plus_white.svg';
import styles, { HEADER_BG } from './MedicalHistory.styles';

const TABS = [
  { key: 'allergy', label: 'Allergy' },
  { key: 'surgical', label: 'Surgical Treatment' },
  { key: 'immunization', label: 'Immunization' },
  { key: 'pastDisease', label: 'Past Disease' },
  { key: 'family', label: 'Family History' },
];

// Dummy records: the design only shows the empty state.
const RECORDS = {
  allergy: [],
  surgical: [],
  immunization: [],
  pastDisease: [],
  family: [],
};

// Figma: "Sidebar > My Medical History" (Allergy tab, empty state)
export default function MedicalHistory({ navigation }) {
  const [tab, setTab] = useState(TABS[0]);
  const records = RECORDS[tab.key];

  const add = () =>
    Alert.alert(`Add ${tab.label}`, 'Adding medical history records is coming soon.');

  return (
    <ScreenContainer scroll={false} statusBarColor={HEADER_BG}>
      <View style={styles.top}>
        <View style={styles.band} />
        <BookingHeader
          title="My Medical History"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrowNavy />}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabs}>
          {TABS.map(item => {
            const selected = item.key === tab.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                accessibilityLabel={item.label}
                onPress={() => setTab(item)}
                style={[styles.tab, selected && styles.tabActive]}>
                <Text style={[styles.tabText, selected && styles.tabTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.body}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          {records.length === 0 ? (
            <View style={styles.empty}>
              <Image
                source={require('../../../public/images/booking/no_allergy.png')}
                style={styles.illustration}
              />
              <Text style={styles.emptyText}>No {tab.label} added</Text>
            </View>
          ) : null}
        </ScrollView>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${tab.label}`}
          testID="add-medical-history"
          onPress={add}
          style={({ pressed }) => [styles.fab, pressed && styles.pressed]}>
          <PlusWhite />
        </Pressable>
      </View>

      <PatientTabBar active="profile" navigation={navigation} />
    </ScreenContainer>
  );
}
