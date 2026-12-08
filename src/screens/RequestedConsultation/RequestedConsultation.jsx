import React, { useMemo, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import { ScreenContainer } from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { BookingHeader, TextTabs } from '../../shared/BookingComponents';
import { BackBlack } from '../../shared/icons';
import SearchNavy from '../../../public/icons/booking/search_navy.svg';
import styles, { screenGradient } from './RequestedConsultation.styles';

const TABS = ['All', 'Pending', 'Accepted'];

// Dummy requests from the design (replace with API data later).
const REQUESTS = [
  {
    id: 'ayesha-khan',
    doctor: 'Dr. Ayesha Khan',
    specialty: 'General Physician',
    requestedOn: '04 Oct 2026',
    status: 'Pending',
    photo: require('../../../public/images/booking/doctor_ayesha_khan.png'),
  },
  {
    id: 'hamza-ali',
    doctor: 'Dr. Hamza Ali',
    specialty: 'Dermatologist',
    requestedOn: '02 Oct 2026',
    status: 'Accepted',
    photo: require('../../../public/images/booking/doctor_hamza_ali.png'),
  },
];

function RequestCard({ request, onView }) {
  const accepted = request.status === 'Accepted';
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Image source={request.photo} style={styles.photo} />
        <View style={styles.cardInfo}>
          <Text numberOfLines={1} style={styles.doctor}>
            {request.doctor}
          </Text>
          <Text numberOfLines={1} style={styles.specialty}>
            {request.specialty}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.dateRow}>
        <Text style={styles.requested}>Online Consultation Requested</Text>
        <Text style={styles.requestedDate}>{request.requestedOn}</Text>
      </View>

      <View style={styles.footer}>
        <View style={[styles.chip, accepted ? styles.chipAccepted : styles.chipPending]}>
          <View
            style={[styles.statusDot, accepted ? styles.dotAccepted : styles.dotPending]}
          />
          <Text
            style={[
              styles.statusText,
              accepted ? styles.statusTextAccepted : styles.statusTextPending,
            ]}>
            {request.status}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View request for ${request.doctor}`}
          testID={`view-request-${request.id}`}
          hitSlop={10}
          onPress={onView}>
          <Text style={styles.viewText}>View →</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Figma: "Screen 4 Requested Consultation"
export default function RequestedConsultation({ navigation }) {
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');

  const requests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REQUESTS.filter(
      item =>
        (tab === 'All' || item.status === tab) &&
        (!q ||
          item.doctor.toLowerCase().includes(q) ||
          item.specialty.toLowerCase().includes(q)),
    );
  }, [tab, query]);

  const view = request => {
    if (request.status === 'Accepted') {
      navigation.navigate('chat', { name: request.doctor, avatar: request.photo });
      return;
    }
    Alert.alert(
      request.doctor,
      `Your online consultation request from ${request.requestedOn} is still pending.`,
    );
  };

  return (
    <ScreenContainer scroll={false} gradient={screenGradient}>
      <BookingHeader
        onBack={() => navigation.goBack()}
        backIcon={<BackBlack />}
      />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Requested consultations</Text>
        <Text style={styles.subtitle}>Your requested consultations</Text>

        <View style={styles.search}>
          <SearchNavy />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search consultation"
            placeholderTextColor={colors.navy}
            accessibilityLabel="Search consultation"
            returnKeyType="search"
            style={styles.searchInput}
          />
        </View>

        <TextTabs
          tabs={TABS}
          active={tab}
          onChange={setTab}
          style={styles.tabs}
          tabStyle={styles.tab}
          textStyle={styles.tabText}
          renderIndicator={() => <View style={styles.tabIndicator} />}
        />

        <View style={styles.list}>
          {requests.map(request => (
            <RequestCard
              key={request.id}
              request={request}
              onView={() => view(request)}
            />
          ))}
          {requests.length === 0 ? (
            <Text style={styles.empty}>No consultations found.</Text>
          ) : null}
        </View>
      </ScrollView>
      <PatientTabBar active="history" navigation={navigation} />
    </ScreenContainer>
  );
}
