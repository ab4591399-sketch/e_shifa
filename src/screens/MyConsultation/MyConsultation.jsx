import React, { useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { PillButton, ScreenContainer } from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { BookingHeader, TextTabs } from '../../shared/BookingComponents';
import { ArrowForwardWhite, BackBlack } from '../../shared/icons';
import Lightbulb from '../../../public/icons/booking/lightbulb.svg';
import HomeOutlineWhite from '../../../public/icons/booking/home_outline_white.svg';
import styles, { screenGradient } from './MyConsultation.styles';

const TABS = ['All', 'Upcoming', 'Consulted', 'Missed', 'No Show'];

// Dummy data: the design only shows the empty state. Add consultations here
// (with a `status` matching one of the tabs) once the API is available.
const CONSULTATIONS = [];

const TIPS = [
  'Check your appointment ID',
  'Make sure the date is correct',
  'Or book a new appointment',
];

// Figma: "My Consultation" (empty state)
export default function MyConsultation({ navigation }) {
  const [tab, setTab] = useState('All');
  const items = CONSULTATIONS.filter(
    item => tab === 'All' || item.status === tab,
  );

  return (
    <ScreenContainer scroll={false} gradient={screenGradient}>
      <BookingHeader
        onBack={() => navigation.goBack()}
        backIcon={<BackBlack />}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContent}>
        <TextTabs
          tabs={TABS}
          active={tab}
          onChange={setTab}
          style={styles.tabs}
          tabStyle={styles.tab}
          textStyle={styles.tabText}
          activeTextStyle={styles.tabTextActive}
          renderIndicator={() => <View style={styles.tabIndicator} />}
        />
      </ScrollView>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {items.length === 0 ? (
          <View style={styles.empty}>
            <Image
              source={require('../../../public/images/booking/appointment_not_found.png')}
              style={styles.illustration}
            />
            <Text style={styles.title}>Appointment Not Found</Text>
            <Text style={styles.body}>
              {'We couldn’t find any appointment\nwith the details you provided.'}
            </Text>

            <View style={styles.tips}>
              <View style={styles.bulb}>
                <Lightbulb />
              </View>
              <View style={styles.tipsCopy}>
                <Text style={styles.tipsTitle}>Try Again</Text>
                {TIPS.map(tip => (
                  <Text key={tip} style={styles.tip}>
                    {`•  ${tip}`}
                  </Text>
                ))}
              </View>
            </View>
          </View>
        ) : null}

        <PillButton
          title="Go to Home"
          testID="go-to-home"
          onPress={() => navigation.reset('home')}
          style={styles.cta}
          leftIcon={<HomeOutlineWhite />}
          rightIcon={<ArrowForwardWhite />}
        />
      </ScrollView>
      <PatientTabBar active="history" navigation={navigation} />
    </ScreenContainer>
  );
}
