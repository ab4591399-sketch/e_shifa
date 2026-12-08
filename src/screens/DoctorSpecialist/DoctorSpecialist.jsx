import React, { useMemo, useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import colors from '../../theme/colors';
import { ScreenContainer } from '../../shared/AuthComponents';
import { BookingHeader } from '../../shared/BookingComponents';
import BackLight from '../../../public/icons/booking/back_light.svg';
import SearchWhite from '../../../public/icons/booking/search_white.svg';
import { s } from '../../theme/scale';
import { SPECIALTIES } from './DoctorSpecialist.data';
import styles from './DoctorSpecialist.styles';

// Radial cyan fill of each specialty tile (light centre -> teal edge).
function TileBackground() {
  return (
    <Svg pointerEvents="none" style={styles.tileFill} width="100%" height="100%">
      <Defs>
        <RadialGradient id="specialtyTile" cx="50%" cy="50%" r="70%">
          <Stop offset="0" stopColor="#A9EAF7" />
          <Stop offset="1" stopColor="#4EB8CD" />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#specialtyTile)" />
    </Svg>
  );
}

function SpecialtyTile({ item, onPress }) {
  const label = item.label.replace(/\n/g, ' ');
  const labelGap = Math.max(item.labelTop - item.iconTop - item.height, 0);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
      <TileBackground />
      <View style={[styles.tileBody, { paddingTop: s(item.iconTop) }]}>
        <Image
          source={item.icon}
          style={{ width: s(item.width), height: s(item.height) }}
        />
        <Text style={[styles.tileLabel, { marginTop: s(labelGap) }]}>
          {item.label}
        </Text>
      </View>
    </Pressable>
  );
}

function chunk(list, size) {
  const rows = [];
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size));
  }
  return rows;
}

// Figma: "Doctor Specialist" (Specialties grid)
export default function DoctorSpecialist({ navigation }) {
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = q
      ? SPECIALTIES.filter(item =>
          item.label.replace(/\n/g, ' ').toLowerCase().includes(q),
        )
      : SPECIALTIES;
    return chunk(items, 3);
  }, [query]);

  const openSpecialty = item =>
    navigation.navigate('findDoctor', {
      specialty: item.label.replace(/\n/g, ' '),
    });

  return (
    <ScreenContainer
      backgroundColor={colors.navy}
      contentStyle={styles.screenContent}
      headerStyle={styles.headerBar}
      header={
        <BookingHeader
          title="Search"
          onBack={() => navigation.goBack()}
          backIcon={<BackLight />}
          titleStyle={styles.headerTitle}
          logoVariant="white"
        />
      }>
      <Text style={styles.title}>Specialties</Text>

      <View style={styles.search}>
        <SearchWhite />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Doctor name, disease & specialty"
          placeholderTextColor="#D7F2FF"
          accessibilityLabel="Search specialties"
          returnKeyType="search"
          onSubmitEditing={() =>
            query.trim() &&
            navigation.navigate('findDoctor', { query: query.trim() })
          }
          style={styles.searchInput}
        />
      </View>

      <View style={styles.sheet}>
        {rows.map(row => (
          <View key={row[0].key} style={styles.row}>
            {row.map(item => (
              <SpecialtyTile
                key={item.key}
                item={item}
                onPress={() => openSpecialty(item)}
              />
            ))}
            {row.length < 3
              ? Array.from({ length: 3 - row.length }).map((_, i) => (
                  <View key={`spacer-${i}`} style={styles.spacer} />
                ))
              : null}
          </View>
        ))}
        {rows.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.empty}>No specialty found.</Text>
          </View>
        ) : null}
      </View>
    </ScreenContainer>
  );
}
