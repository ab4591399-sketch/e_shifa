import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { ScreenContainer } from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { BookingHeader, StarRating } from '../../shared/BookingComponents';
import { BackNavy, ChevronDownNavy } from '../../shared/icons';
import SearchNavy from '../../../public/icons/booking/search_navy.svg';
import FavouriteOutline from '../../../public/icons/booking/favourite_outline.svg';
import FavouriteFilled from '../../../public/icons/booking/favourite_filled.svg';
import ShareIcon from '../../../public/icons/booking/share.svg';
import { DOCTORS, FILTERS } from './FindDoctor.data';
import styles, { screenGradient } from './FindDoctor.styles';

function DoctorCard({ doctor, favourite, onFavourite, onChat, onBook }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Image source={doctor.photo} style={styles.photo} />
        <View style={styles.info}>
          <Text numberOfLines={1} style={styles.name}>
            {doctor.name.trim()}
          </Text>
          <Text numberOfLines={1} style={styles.degree}>
            {doctor.degree}
          </Text>
          <View style={styles.ratingRow}>
            <StarRating rating={doctor.rating} />
            <Text style={styles.ratingValue}>
              {doctor.rating}{' '}
              <Text style={styles.reviews}>({doctor.reviews} reviews)</Text>
            </Text>
          </View>
          <View style={styles.availableRow}>
            <View
              style={[
                styles.availableDot,
                !doctor.available && styles.unavailableDot,
              ]}
            />
            <Text style={styles.availableText}>
              {doctor.available ? 'Available Today' : 'Not Available Today'}
            </Text>
          </View>
        </View>
        <View style={styles.fee}>
          <Text style={styles.feeValue}>Rs {doctor.fee}</Text>
          <Text style={styles.feeLabel}>Consultation Fee</Text>
        </View>
      </View>

      <View style={styles.tagRow}>
        <View style={styles.tag}>
          <Text numberOfLines={1} style={styles.tagText}>
            {doctor.specialty}
          </Text>
        </View>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${favourite ? 'Remove' : 'Add'} ${doctor.name.trim()} ${favourite ? 'from' : 'to'} favourites`}
            hitSlop={8}
            onPress={onFavourite}>
            {favourite ? <FavouriteFilled /> : <FavouriteOutline />}
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Share ${doctor.name.trim()}`}
            hitSlop={8}>
            <ShareIcon />
          </Pressable>
        </View>
      </View>

      <View style={styles.buttons}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Chat with ${doctor.name.trim()}`}
          onPress={onChat}
          style={({ pressed }) => [styles.chatButton, pressed && styles.pressed]}>
          <Text style={styles.chatText}>Chat Me</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Book appointment with ${doctor.name.trim()}`}
          testID={`book-${doctor.id}`}
          onPress={onBook}
          style={({ pressed }) => [styles.bookButton, pressed && styles.pressed]}>
          <Text style={styles.bookText}>Book Appointment</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Figma: "Find Doctor"
export default function FindDoctor({ navigation, params = {} }) {
  const specialty = params?.specialty;
  const [query, setQuery] = useState(params?.query || '');
  const [activeFilter, setActiveFilter] = useState(
    specialty ? 'Speciality' : null,
  );
  const [favourites, setFavourites] = useState([]);

  const doctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter(doctor => {
      if (q && !doctor.name.toLowerCase().includes(q)) {
        return false;
      }
      if (activeFilter === 'Speciality' && specialty) {
        return doctor.specialty === specialty;
      }
      if (activeFilter === 'Favourite') {
        return favourites.includes(doctor.id);
      }
      return true;
    });
  }, [query, activeFilter, favourites, specialty]);

  const toggleFavourite = id =>
    setFavourites(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id],
    );

  return (
    <ScreenContainer scroll={false} gradient={screenGradient}>
      <BookingHeader
        title="Find Doctor"
        onBack={() => navigation.goBack()}
        backIcon={<BackNavy />}
      />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.search}>
          <SearchNavy />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name..."
            placeholderTextColor="rgba(5,63,92,0.8)"
            accessibilityLabel="Search doctors by name"
            returnKeyType="search"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.filters}>
          {FILTERS.map(filter => {
            const selected = activeFilter === filter;
            return (
              <Pressable
                key={filter}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={`Filter by ${filter}`}
                onPress={() => setActiveFilter(selected ? null : filter)}
                style={[styles.filterChip, selected && styles.filterChipActive]}>
                <Text style={styles.filterText}>{filter}</Text>
                <ChevronDownNavy />
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.divider, styles.dividerBottom]} />

        <View style={styles.list}>
          {doctors.map(doctor => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              favourite={favourites.includes(doctor.id)}
              onFavourite={() => toggleFavourite(doctor.id)}
              onChat={() =>
                navigation.navigate('chat', {
                  name: doctor.name.trim(),
                  avatar: doctor.photo,
                  doctor,
                })
              }
              onBook={() => navigation.navigate('bookAppointment', { doctor })}
            />
          ))}
          {doctors.length === 0 ? (
            <Text style={styles.empty}>No doctors match your search.</Text>
          ) : null}
        </View>
      </ScrollView>
      <PatientTabBar active="consult" navigation={navigation} />
    </ScreenContainer>
  );
}
