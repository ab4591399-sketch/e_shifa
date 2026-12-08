import React, { useMemo, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { BackButton, PillButton, ScreenContainer } from '../../shared/AuthComponents';
import BackWhite from '../../../public/icons/booking/back_white.svg';
import TriangleLeft from '../../../public/icons/booking/triangle_left.svg';
import TriangleRight from '../../../public/icons/booking/triangle_right.svg';
import styles, { BG } from './BookAppointment.styles';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// Dummy slots (replace with the doctor's real availability).
const HOURS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
];

function today() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}

const dayValue = ({ year, month, day }) => year * 10000 + month * 100 + day;

/** Weeks (Monday first) of the given month; empty cells are null. */
function buildWeeks(year, month) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) {
    cells.push(null);
  }
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

// Figma: "Book Appointment select Date and time"
export default function BookAppointment({ navigation, params = {} }) {
  const doctor = params?.doctor;
  const [initial] = useState(today);
  const [view, setView] = useState({ year: initial.year, month: initial.month });
  const [selected, setSelected] = useState(initial);
  const [hour, setHour] = useState(null);

  const weeks = useMemo(() => buildWeeks(view.year, view.month), [view]);

  const isPast = day => dayValue({ ...view, day }) < dayValue(initial);
  const atFirstMonth =
    view.year === initial.year && view.month === initial.month;

  const shiftMonth = delta =>
    setView(({ year, month }) => {
      const next = new Date(year, month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const isSelected = day =>
    day &&
    selected.year === view.year &&
    selected.month === view.month &&
    selected.day === day;

  const next = () => {
    if (!selected || !hour) {
      Alert.alert('Book Appointment', 'Please select a time slot.');
      return;
    }
    const dateLabel = `${MONTHS[selected.month]} ${selected.day}, ${selected.year}`;
    navigation.navigate('payment', {
      doctor,
      date: new Date(selected.year, selected.month, selected.day).toISOString(),
      dateLabel,
      time: hour,
    });
  };

  return (
    <ScreenContainer
      backgroundColor={BG}
      headerStyle={styles.headerBar}
      header={
        <View style={styles.header}>
          <BackButton onPress={() => navigation.goBack()} style={styles.back}>
            <BackWhite />
          </BackButton>
          <Text numberOfLines={1} style={styles.title}>
            Book Appointment
          </Text>
        </View>
      }>
      <Text style={[styles.sectionTitle, styles.firstSection]}>Select Date</Text>

      <View style={styles.calendar}>
        <View style={styles.monthRow}>
          <Text style={styles.month}>
            {MONTHS[view.month]} {view.year}
          </Text>
          <View style={styles.monthArrows}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Previous month"
              accessibilityState={{ disabled: atFirstMonth }}
              disabled={atFirstMonth}
              hitSlop={10}
              onPress={() => shiftMonth(-1)}
              style={atFirstMonth && styles.arrowDisabled}>
              <TriangleLeft />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Next month"
              hitSlop={10}
              onPress={() => shiftMonth(1)}>
              <TriangleRight />
            </Pressable>
          </View>
        </View>

        <View style={[styles.week, styles.weekHeader]}>
          {WEEKDAYS.map(day => (
            <View key={day} style={styles.cell}>
              <Text style={styles.weekday}>{day}</Text>
            </View>
          ))}
        </View>

        {weeks.map(week => (
          <View key={week.find(Boolean)} style={styles.week}>
            {week.map((day, index) => {
              const active = isSelected(day);
              const past = day && isPast(day);
              return (
                <View key={day || `empty-${index}`} style={styles.cell}>
                  {day ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ selected: !!active, disabled: past }}
                      accessibilityLabel={`${MONTHS[view.month]} ${day}`}
                      disabled={past}
                      onPress={() => setSelected({ ...view, day })}
                      style={[styles.day, active && styles.dayActive]}>
                      <Text
                        style={[
                          styles.dayText,
                          past && styles.dayTextPast,
                          active && styles.dayTextActive,
                        ]}>
                        {day}
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              );
            })}
          </View>
        ))}
      </View>

      <Text style={[styles.sectionTitle, styles.hourTitle]}>Select Hour</Text>

      <View style={styles.hours}>
        {HOURS.map(item => {
          const active = item === hour;
          return (
            <View key={item} style={styles.slotCell}>
            <Pressable
              accessibilityRole="radio"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item}
              onPress={() => setHour(item)}
              style={[styles.slot, active && styles.slotActive]}>
              <Text style={[styles.slotText, active && styles.slotTextActive]}>
                {item}
              </Text>
            </Pressable>
            </View>
          );
        })}
      </View>

      <PillButton
        title="Next"
        testID="book-appointment-next"
        onPress={next}
        variant="light"
        style={styles.cta}
      />
    </ScreenContainer>
  );
}
