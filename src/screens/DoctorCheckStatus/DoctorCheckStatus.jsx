import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { DoctorTabBar } from '../../shared/AppShell';
import { BackNavy } from '../../shared/icons';
import LightbulbIcon from '../../../public/icons/doctor2/lightbulb.svg';
import HomeIcon from '../../../public/icons/doctor2/home_outline_white.svg';
import ArrowIcon from '../../../public/icons/doctor2/arrow_right_white_16.svg';
import { s } from '../../theme/scale';
import styles, { bottomGradient } from './DoctorCheckStatus.styles';

const TABS = ['All', 'Upcoming', 'Consulted', 'Missed', 'No Show'];

const TIPS = [
  'Check your appointment ID',
  'Make sure the date is correct',
  'Or book a new appointment',
];

// Dummy data: no appointment matches yet, every tab shows the empty state.
const APPOINTMENTS_BY_TAB = {};

// Figma: "Check Status" (415:994)
export default function DoctorCheckStatus({ navigation, params = {} }) {
  const [tab, setTab] = useState(
    TABS.includes(params.tab) ? params.tab : TABS[0],
  );
  const results = APPOINTMENTS_BY_TAB[tab] || [];

  return (
    <ScreenContainer
      scroll={false}
      decorations={
        <View pointerEvents="none" style={styles.bottomGlow}>
          <GradientFill {...bottomGradient} />
        </View>
      }>
      <View style={styles.header}>
        <BackButton onPress={() => navigation?.goBack()} style={styles.back}>
          <BackNavy width={s(24)} height={s(21)} />
        </BackButton>
        <EShifaLogo width={s(56)} height={s(50)} />
      </View>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabs}>
          {TABS.map(item => {
            const selected = tab === item;
            return (
              <Pressable
                key={item}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                accessibilityLabel={item}
                onPress={() => setTab(item)}
                style={[styles.tab, selected && styles.tabSelected]}>
                <Text style={[styles.tabText, selected && styles.tabTextSelected]}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {results.length === 0 ? (
          <>
            <Image
              source={require('../../../public/images/doctor2/appointment_not_found.png')}
              style={styles.illustration}
            />
            <Text style={styles.title}>Appointment Not Found</Text>
            <Text style={styles.subtitle}>
              {'We couldn’t find any appointment\nwith the details you provided.'}
            </Text>

            <View style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <LightbulbIcon />
              </View>
              <View style={styles.tipCopy}>
                <Text style={styles.tipTitle}>Try Again</Text>
                {TIPS.map(tip => (
                  <Text key={tip} style={styles.tipText}>
                    {`•  ${tip}`}
                  </Text>
                ))}
              </View>
            </View>
          </>
        ) : null}

        <PillButton
          title="Go to Home"
          testID="go-to-home"
          onPress={() => navigation?.navigate('doctorHome')}
          style={styles.cta}
          leftIcon={<HomeIcon />}
          leftIconStyle={styles.ctaLeftIcon}
          rightIcon={<ArrowIcon />}
          rightIconStyle={styles.ctaRightIcon}
        />
      </ScrollView>
      <DoctorTabBar active="appointments" navigation={navigation} />
    </ScreenContainer>
  );
}
