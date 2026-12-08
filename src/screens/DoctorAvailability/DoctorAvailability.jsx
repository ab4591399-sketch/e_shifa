import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import colors from '../../theme/colors';
import {
  CroppedImage,
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import DoctorHeader from '../../shared/DoctorHeader';
import {
  ArrowRightWhite,
  ChevronSmall,
  Clock,
  Moon,
  Person,
  Sun,
} from '../../shared/icons';
import styles, { avatarCrop, bannerGradient } from './DoctorAvailability.styles';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const SHIFTS = [
  {
    key: 'morning',
    title: 'Morning Slot',
    subtitle: 'Standard OP consultation',
    icon: <Sun />,
    iconBackground: '#FFDDAE',
    start: '09:00 AM',
    end: '01:00 PM',
  },
  {
    key: 'evening',
    title: 'Evening Slot',
    subtitle: 'Post-clinic tele-rounds',
    icon: <Moon />,
    iconBackground: '#ADDAFD',
    start: '05:00 PM',
    end: '09:00 PM',
  },
];

function TimeBox({ label, time }) {
  return (
    <View style={styles.timeBox}>
      <View style={styles.timeCopy}>
        <Text style={styles.timeLabel}>{label}</Text>
        <View style={styles.timeValueRow}>
          <Clock />
          <Text style={styles.timeValue}>{time}</Text>
        </View>
      </View>
      <ChevronSmall />
    </View>
  );
}

// Figma: "Main" (doctor registration step 3: Set Your Availability)
export default function DoctorAvailability({ onBack, onComplete }) {
  const [days, setDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [enabled, setEnabled] = useState({ morning: true, evening: true });

  const toggleDay = day =>
    setDays(current =>
      current.includes(day)
        ? current.filter(item => item !== day)
        : [...current, day],
    );

  const complete = () => {
    if (!days.length) {
      Alert.alert('Working days', 'Select at least one working day.');
      return;
    }
    if (!enabled.morning && !enabled.evening) {
      Alert.alert('Shift schedule', 'Turn on at least one shift.');
      return;
    }
    onComplete();
  };

  return (
    <ScreenContainer
      backgroundColor={colors.availabilityBg}
      headerStyle={styles.fixedHeader}
      header={
        <DoctorHeader
          title="Doctor Onboarding"
          onBack={onBack}
          bar
          backgroundColor="rgba(249,249,255,0.85)"
          right={
            <View style={styles.profileBadge}>
              <Person />
            </View>
          }
        />
      }>

      <View style={styles.intro}>
        <Text style={styles.title}>Set Your Availability</Text>
        <Text style={styles.description}>
          {'Configure your weekly working hours and patient\nappointment slots for seamless virtual care.'}
        </Text>
      </View>

      <View style={styles.banner}>
        <GradientFill {...bannerGradient} />
        <CroppedImage
          source={require('../../../public/images/availability_doctor.jpg')}
          crop={avatarCrop}
          style={styles.avatar}
        />
        <View style={styles.bannerCopy}>
          <Text style={styles.bannerTitle}>Smart Slot Allocation</Text>
          <Text style={styles.bannerText}>
            {'Patients book only within confirmed hours.\nInstant telehealth calls remain optional.'}
          </Text>
        </View>
      </View>

      <View style={styles.days}>
        <Text style={styles.sectionLabel}>Select Working Days</Text>
        <View style={styles.dayRow}>
          {DAYS.map(day => {
            const selected = days.includes(day);
            return (
              <Pressable
                key={day}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={day}
                onPress={() => toggleDay(day)}
                style={[styles.dayChip, selected && styles.dayChipSelected]}>
                <Text style={[styles.dayText, selected && styles.dayTextSelected]}>
                  {day}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.shifts}>
        <Text style={styles.sectionLabel}>Daily Shift Schedules</Text>
        {SHIFTS.map(shift => {
          const on = enabled[shift.key];
          return (
            <View key={shift.key} style={styles.shiftCard}>
              <View style={styles.shiftHeader}>
                <View style={styles.shiftInfo}>
                  <View
                    style={[
                      styles.shiftIcon,
                      { backgroundColor: shift.iconBackground },
                    ]}>
                    {shift.icon}
                  </View>
                  <View>
                    <Text style={styles.shiftTitle}>{shift.title}</Text>
                    <Text style={styles.shiftSubtitle}>{shift.subtitle}</Text>
                  </View>
                </View>
                <Pressable
                  accessibilityRole="switch"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={shift.title}
                  hitSlop={8}
                  onPress={() =>
                    setEnabled(prev => ({ ...prev, [shift.key]: !prev[shift.key] }))
                  }
                  style={[styles.switchTrack, !on && styles.switchTrackOff]}>
                  <View style={[styles.switchKnob, !on && styles.switchKnobOff]} />
                </Pressable>
              </View>
              <View style={[styles.timeRow, !on && styles.timeRowDisabled]}>
                <TimeBox label="Start Time" time={shift.start} />
                <TimeBox label="End Time" time={shift.end} />
              </View>
            </View>
          );
        })}
      </View>

      <PillButton
        title="Complete Registration"
        testID="complete-registration"
        onPress={complete}
        style={styles.cta}
        textStyle={styles.ctaText}
        rightIcon={<ArrowRightWhite />}
      />
    </ScreenContainer>
  );
}
