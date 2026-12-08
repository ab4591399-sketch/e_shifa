import React, { useState } from 'react';
import { Alert, Linking, Pressable, Text, View } from 'react-native';
import { ScreenContainer } from '../../shared/AuthComponents';
import DialerSearch from '../../../public/icons/shell/dialer_search.svg';
import MoreVert from '../../../public/icons/shell/more_vert.svg';
import CallPhone from '../../../public/icons/shell/call_phone.svg';
import styles from './CustomerCare.styles';

// eShifa helpline (dummy until the real number is supplied).
const CARE_NUMBER = '0300-0000000';

const KEYS = [
  ['1', ''],
  ['2', 'ABC'],
  ['3', 'DEF'],
  ['4', 'GHI'],
  ['5', 'JKL'],
  ['6', 'MNO'],
  ['7', 'PQRS'],
  ['8', 'TUV'],
  ['9', 'WXYZ'],
  ['*', ''],
  ['0', '+'],
  ['#', ''],
];

// Figma: "Customer" (253:2118) — customer care dialer.
export default function CustomerCare({ navigation }) {
  const [number, setNumber] = useState(CARE_NUMBER);
  const [edited, setEdited] = useState(false);

  const press = digit => {
    setNumber(current => (edited ? current + digit : digit));
    setEdited(true);
  };

  const backspace = () => {
    setEdited(true);
    setNumber(current => (edited ? current.slice(0, -1) : ''));
  };

  const call = () => {
    const dial = number.replace(/[^0-9+*#]/g, '');
    if (!dial) {
      Alert.alert('Customer Care', 'Enter a number to call.');
      return;
    }
    Promise.resolve(Linking.openURL(`tel:${dial}`)).catch(() =>
      Alert.alert('Customer Care', 'Calling is not available on this device.'),
    );
  };

  const more = () =>
    Alert.alert('Customer Care', undefined, [
      { text: 'Help & Support', onPress: () => navigation.navigate('helpSupport') },
      { text: 'Report a Problem', onPress: () => navigation.navigate('reportProblem') },
      { text: 'Reset number', onPress: () => { setNumber(CARE_NUMBER); setEdited(false); } },
      { text: 'Cancel', style: 'cancel' },
    ]);

  return (
    <ScreenContainer
      headerStyle={styles.headerBar}
      header={
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Search help topics"
            hitSlop={12}
            onPress={() => navigation.navigate('helpSupport')}>
            <DialerSearch />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="More options"
            hitSlop={12}
            onPress={more}
            style={styles.more}>
            <MoreVert />
          </Pressable>
        </View>
      }>
      <Pressable
        accessibilityRole="text"
        accessibilityLabel={`Number ${number}`}
        accessibilityHint="Long press to delete the last digit"
        onLongPress={backspace}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={styles.number}>
          {number || ' '}
        </Text>
      </Pressable>

      <View style={styles.keypad}>
        {KEYS.map(([digit, letters]) => (
          <Pressable
            key={digit}
            accessibilityRole="button"
            accessibilityLabel={digit}
            onPress={() => press(digit)}
            onLongPress={digit === '0' ? () => press('+') : undefined}
            style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}>
            <Text style={styles.digit}>{digit}</Text>
            {letters ? <Text style={styles.letters}>{letters}</Text> : null}
          </Pressable>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Call customer care"
        testID="customer-care-call"
        onPress={call}
        style={({ pressed }) => [styles.call, pressed && styles.callPressed]}>
        <CallPhone />
      </Pressable>
    </ScreenContainer>
  );
}
