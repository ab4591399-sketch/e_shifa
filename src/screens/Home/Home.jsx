import React from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientFill, ScreenContainer } from '../../shared/AuthComponents';
import { MainHeader, PatientTabBar } from '../../shared/AppShell';
import SearchIcon from '../../../public/icons/shell/search.svg';
import CommunityChat from '../../../public/icons/shell/community_chat.svg';
import ArrowRightThin from '../../../public/icons/shell/arrow_right_thin.svg';
import styles, { backdropGradient } from './Home.styles';

const SERVICE_CARDS = [
  {
    key: 'consult',
    title: '24/7 Doctors\nAvailable',
    cta: 'Consult Now',
    route: 'doctorSpecialist',
    image: require('../../../public/images/shell/home_doctor_female.png'),
    cardStyle: styles.cardConsult,
    imageStyle: styles.photoFemale,
    textStyle: styles.cardCopyConsult,
  },
  {
    key: 'specialist',
    title: 'Find Best\nSpecialist',
    cta: 'Book Appointments',
    route: 'findDoctor',
    image: require('../../../public/images/shell/home_doctor_male.png'),
    cardStyle: styles.cardSpecialist,
    imageStyle: styles.photoMale,
    textStyle: styles.cardCopySpecialist,
  },
];

// Figma: "Screen 4 Home" (115:809) — patient home.
export default function Home({ navigation, params = {} }) {
  const insets = useSafeAreaInsets();
  const name = params.name || 'Hina';

  return (
    <ScreenContainer
      scroll={false}
      decorations={
        <View
          pointerEvents="none"
          style={[styles.backdrop, { top: insets.top + styles.backdrop.top }]}>
          <GradientFill {...backdropGradient} radius={30} />
        </View>
      }>
      <MainHeader onMenu={() => navigation.openSidebar()} />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.greetingRow}>
          <View style={styles.greeting}>
            <Text style={styles.hello}>Hello, {name}</Text>
            <Text style={styles.subtitle}>Find the Best Medical Care for You</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="search"
          accessibilityLabel="Search for doctors"
          testID="home-search"
          onPress={() => navigation.navigate('findDoctor')}
          style={styles.search}>
          <SearchIcon />
          <TextInput
            editable={false}
            pointerEvents="none"
            placeholder="Search for the doctors, specialty, symptoms"
            placeholderTextColor={styles.searchText.color}
            style={styles.searchText}
          />
        </Pressable>

        <View style={styles.cardRow}>
          {SERVICE_CARDS.map(card => (
            <Pressable
              key={card.key}
              accessibilityRole="button"
              accessibilityLabel={card.title.replace('\n', ' ')}
              testID={card.key === 'consult' ? 'home-consult-now' : undefined}
              onPress={() => navigation.navigate(card.route)}
              style={({ pressed }) => [
                styles.card,
                card.cardStyle,
                pressed && styles.pressed,
              ]}>
              <Image source={card.image} style={card.imageStyle} />
              <View style={card.textStyle}>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardCta}>{card.cta}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Order Medicine"
          onPress={() => navigation.navigate('pharmacy')}
          style={({ pressed }) => [styles.orderCard, pressed && styles.pressed]}>
          <Image
            source={require('../../../public/images/shell/home_medicine_cart.png')}
            style={styles.cart}
          />
          <View style={styles.orderCopy}>
            <Text style={styles.orderTitle}>Order Medicine</Text>
            <Text style={styles.orderCta}>Click to Order</Text>
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ask a Question"
          onPress={() => navigation.navigate('forum')}
          style={({ pressed }) => [styles.communityCard, pressed && styles.pressed]}>
          <View style={styles.communityHeader}>
            <View style={styles.communityIcon}>
              <CommunityChat />
            </View>
            <Text style={styles.communityLabel}>COMMUNITY</Text>
          </View>
          <Text style={styles.askTitle}>Ask a Question</Text>
          <Text style={styles.askText}>Get a reply from qualified doctors</Text>
          <View style={styles.askArrow}>
            <ArrowRightThin />
          </View>
        </Pressable>
      </ScrollView>

      <PatientTabBar active="home" navigation={navigation} />
    </ScreenContainer>
  );
}
