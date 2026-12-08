import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PillButton } from './AuthComponents';
import styles from './pickers.styles';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const pad = n => String(n).padStart(2, '0');

/** "DD / MM / YYYY" for a Date. */
export const formatDate = date =>
  date ? `${pad(date.getDate())} / ${pad(date.getMonth() + 1)} / ${date.getFullYear()}` : '';

function Sheet({ visible, title, onClose, children }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable
          accessibilityLabel="Close"
          style={styles.backdropTap}
          onPress={onClose}
        />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.handle} />
          <Text style={styles.title}>{title}</Text>
          {children}
        </View>
      </View>
    </Modal>
  );
}

/** Bottom-sheet list of options (dropdown). */
export function OptionSheet({ visible, title, options, selected, onSelect, onClose }) {
  return (
    <Sheet visible={visible} title={title} onClose={onClose}>
      <ScrollView style={styles.optionList} bounces={false}>
        {options.map(option => {
          const active = option === selected;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              accessibilityLabel={option}
              onPress={() => {
                onSelect(option);
                onClose();
              }}
              style={[styles.option, active && styles.optionActive]}>
              <Text style={[styles.optionText, active && styles.optionTextActive]}>
                {option}
              </Text>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active ? <View style={styles.radioDot} /> : null}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </Sheet>
  );
}

/** Bottom-sheet month calendar with month and year navigation. */
export function CalendarSheet({
  visible,
  title = 'Select Date',
  value,
  onSelect,
  onClose,
  minDate,
  maxDate,
}) {
  const initial = value || maxDate || new Date();
  const [month, setMonth] = useState(initial.getMonth());
  const [year, setYear] = useState(initial.getFullYear());
  const [picked, setPicked] = useState(value || null);
  const [yearMode, setYearMode] = useState(false);

  const days = useMemo(() => {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const count = new Date(year, month + 1, 0).getDate();
    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from({ length: count }, (_, i) => i + 1),
    ];
  }, [month, year]);

  const years = useMemo(() => {
    const last = (maxDate || new Date()).getFullYear();
    const firstYear = minDate ? minDate.getFullYear() : last - 100;
    const list = [];
    for (let y = last; y >= firstYear; y -= 1) list.push(y);
    return list;
  }, [minDate, maxDate]);

  const outOfRange = day => {
    const date = new Date(year, month, day);
    return (minDate && date < minDate) || (maxDate && date > maxDate);
  };

  const shiftMonth = delta => {
    const next = new Date(year, month + delta, 1);
    setMonth(next.getMonth());
    setYear(next.getFullYear());
  };

  const isPicked = day =>
    picked &&
    picked.getDate() === day &&
    picked.getMonth() === month &&
    picked.getFullYear() === year;

  return (
    <Sheet visible={visible} title={title} onClose={onClose}>
      <View style={styles.monthRow}>
        <Pressable
          accessibilityLabel="Previous month"
          hitSlop={10}
          onPress={() => shiftMonth(-1)}
          style={styles.navButton}>
          <Text style={styles.navText}>‹</Text>
        </Pressable>
        <Pressable
          accessibilityLabel="Choose year"
          onPress={() => setYearMode(mode => !mode)}
          style={styles.monthLabelButton}>
          <Text style={styles.monthLabel}>
            {MONTHS[month]} {year} ▾
          </Text>
        </Pressable>
        <Pressable
          accessibilityLabel="Next month"
          hitSlop={10}
          onPress={() => shiftMonth(1)}
          style={styles.navButton}>
          <Text style={styles.navText}>›</Text>
        </Pressable>
      </View>

      {yearMode ? (
        <ScrollView style={styles.yearList} contentContainerStyle={styles.yearGrid}>
          {years.map(y => (
            <Pressable
              key={y}
              accessibilityLabel={String(y)}
              onPress={() => {
                setYear(y);
                setYearMode(false);
              }}
              style={[styles.yearCell, y === year && styles.dayActive]}>
              <Text style={[styles.dayText, y === year && styles.dayTextActive]}>{y}</Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <>
          <View style={styles.weekRow}>
            {WEEKDAYS.map(d => (
              <Text key={d} style={styles.weekday}>
                {d}
              </Text>
            ))}
          </View>
          <View style={styles.grid}>
            {days.map((day, index) => {
              if (!day) return <View key={`e${index}`} style={styles.dayCell} />;
              const disabled = outOfRange(day);
              const active = isPicked(day);
              return (
                <Pressable
                  key={day}
                  accessibilityLabel={`${day} ${MONTHS[month]} ${year}`}
                  disabled={disabled}
                  onPress={() => setPicked(new Date(year, month, day))}
                  style={styles.dayCell}>
                  <View style={[styles.day, active && styles.dayActive]}>
                    <Text
                      style={[
                        styles.dayText,
                        disabled && styles.dayTextDisabled,
                        active && styles.dayTextActive,
                      ]}>
                      {day}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </>
      )}

      <PillButton
        title="Done"
        testID="calendar-done"
        disabled={!picked}
        onPress={() => {
          onSelect(picked);
          onClose();
        }}
        style={styles.done}
      />
    </Sheet>
  );
}
