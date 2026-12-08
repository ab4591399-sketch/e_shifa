import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { ScreenContainer } from '../../shared/AuthComponents';
import { DoctorTabBar } from '../../shared/AppShell';
import { DoctorPageHeader } from '../../shared/DoctorComponents';
import CoinDollar from '../../../public/icons/doctor/coin_dollar.svg';
import CheckCircleYellow from '../../../public/icons/doctor/check_circle_yellow.svg';
import ClockYellow from '../../../public/icons/doctor/clock_yellow.svg';
import { s } from '../../theme/scale';
import styles from './DoctorEarnings.styles';

// Dummy data until the earnings API is wired in.
const STATS = [
  {
    key: 'revenue',
    label: 'Total revenue from consultations',
    value: 'Rs.48,500',
    Icon: CoinDollar,
    size: 36,
  },
  {
    key: 'completed',
    label: 'Completed Consultations',
    value: '32',
    Icon: CheckCircleYellow,
    size: 30,
  },
  {
    key: 'pending',
    label: 'Pending Payments',
    value: 'Rs.6,500',
    Icon: ClockYellow,
    size: 36,
  },
];

// Figma: "Earnings" (411:410)
export default function DoctorEarnings({ navigation }) {
  return (
    <ScreenContainer
      scroll={false}
      headerStyle={styles.headerBand}
      header={
        <DoctorPageHeader
          title="Earnings"
          onBack={() => navigation.goBack()}
        />
      }>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.stats}>
          {STATS.map(stat => (
            <View
              key={stat.key}
              accessible
              accessibilityLabel={`${stat.label}: ${stat.value}`}
              style={styles.card}>
              <View style={styles.iconCircle}>
                <stat.Icon width={s(stat.size)} height={s(stat.size)} />
              </View>
              <View style={styles.cardCopy}>
                <Text style={styles.label}>{stat.label}</Text>
                <Text style={styles.value}>{stat.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <Image
          source={require('../../../public/images/doctor/earnings_wallet.png')}
          style={styles.illustration}
        />
        <Text style={styles.footerTitle}>Your hard work makes a difference</Text>
        <Text style={styles.footerText}>Keep proving excellent care!</Text>
      </ScrollView>
      <DoctorTabBar active="earnings" navigation={navigation} />
    </ScreenContainer>
  );
}
