import React, { useMemo, useState } from 'react';
import { Image, Linking, Pressable, Text, TextInput, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import ChevronBack from '../../../public/icons/commerce/chevron_back_navy.svg';
import SearchIcon from '../../../public/icons/commerce/search_navy.svg';
import ArrowLong from '../../../public/icons/commerce/arrow_long_white.svg';
import ArrowLongSmall from '../../../public/icons/commerce/arrow_long_white_small.svg';
import PhoneHangup from '../../../public/icons/commerce/phone_hangup_navy.svg';
import ShieldCheck from '../../../public/icons/commerce/shield_check_navy.svg';
import { s } from '../../theme/scale';
import styles, { screenGradient } from './Pharmacy.styles';

// Dummy data: replace with the pharmacies API.
const PHARMACIES = [
  {
    id: 'dwatson',
    name: 'D-Watson',
    subtitle: 'Check medicine availability',
    type: 'Online pharmacy',
    logo: require('../../../public/images/commerce/dwatson_logo.png'),
    website: 'https://www.dwatson.pk',
    phone: '+92518358004',
  },
];

function PharmacyCard({ pharmacy }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.logoBox}>
          <Image source={pharmacy.logo} style={styles.logo} />
        </View>
        <View>
          <Text style={styles.name}>{pharmacy.name}</Text>
          <Text style={styles.subtitle}>{pharmacy.subtitle}</Text>
          <Text style={styles.type}>{pharmacy.type}</Text>
        </View>
      </View>
      <PillButton
        title="Visit Pharmacy Website"
        accessibilityLabel={`Visit ${pharmacy.name} website`}
        onPress={() => Linking.openURL(pharmacy.website).catch(() => {})}
        inline
        style={styles.visitButton}
        rightIcon={<ArrowLong />}
      />
      <PillButton
        title="Call Pharmacy"
        accessibilityLabel={`Call ${pharmacy.name}`}
        onPress={() => Linking.openURL(`tel:${pharmacy.phone}`).catch(() => {})}
        variant="secondary"
        inline
        style={styles.callButton}
        rightIcon={<PhoneHangup />}
      />
    </View>
  );
}

// Figma: "Screen 4 ePharmacy"
export default function Pharmacy({ navigation, params = {} }) {
  const [query, setQuery] = useState(params.query || '');
  const [showAll, setShowAll] = useState(false);

  // Search is local for now (by pharmacy name) until the medicine API exists.
  const pharmacies = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? PHARMACIES.filter(p => p.name.toLowerCase().includes(q))
      : PHARMACIES;
    return showAll ? list : list.slice(0, 1);
  }, [query, showAll]);

  return (
    <ScreenContainer
      gradient={screenGradient}
      statusBarColor="#FFFFFF"
      header={
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <BackButton onPress={() => navigation.goBack()} style={styles.back}>
              <ChevronBack />
            </BackButton>
            <Text style={styles.headerTitle}>ePharmacy</Text>
          </View>
          <EShifaLogo width={s(56)} height={s(48)} />
        </View>
      }>
      <Text style={styles.title}>Find Your Medicine</Text>
      <Text style={styles.description}>
        {'Search for a medicine and find pharmacies\nthat may have it available.'}
      </Text>

      <View style={styles.search}>
        <SearchIcon />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search medicine name..."
          placeholderTextColor="#053F5C"
          accessibilityLabel="Search medicine name"
          returnKeyType="search"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Pharmacies</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="View all pharmacies"
          hitSlop={8}
          onPress={() => setShowAll(v => !v)}>
          <Text style={styles.viewAll}>View all</Text>
        </Pressable>
      </View>

      {pharmacies.length ? (
        pharmacies.map(p => <PharmacyCard key={p.id} pharmacy={p} />)
      ) : (
        <View style={styles.card}>
          <Text style={styles.subtitle}>No pharmacies found.</Text>
        </View>
      )}

      <PillButton
        title="Order History"
        testID="pharmacy-order-history"
        onPress={() => navigation.navigate('orderHistory')}
        style={styles.orderButton}
        rightIcon={<ArrowLongSmall />}
      />

      <View style={styles.safeCard}>
        <View style={styles.safeRow}>
          <ShieldCheck />
          <Text style={styles.safeTitle}>Safe & trusted connections</Text>
        </View>
        <Text style={styles.safeText}>
          {"Check the pharmacy's listing and availability\nbefore purchasing."}
        </Text>
      </View>
    </ScreenContainer>
  );
}
