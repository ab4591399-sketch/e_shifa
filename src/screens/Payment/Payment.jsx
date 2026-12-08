import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import {
  BackButton,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { FormField } from '../../shared/CommerceComponents';
import {
  BackNavyShort,
  EmailGrey,
  UnlockGrey,
} from '../../shared/icons';
import PersonNavy from '../../../public/icons/commerce/person_navy.svg';
import styles from './Payment.styles';
import EyeIcon from '../../shared/EyeIcon';

// "1234567812345678" -> "1234 5678 1234 5678"
const formatCard = value =>
  value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})(?=.)/g, '$1 ');

// "1226" -> "12/26"
const formatExpiry = value => {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

// Figma: "Payment Screen" (Payments Details)
export default function Payment({ navigation, params = {} }) {
  const [form, setForm] = useState({
    email: '',
    password: '',
    card: '',
    expiry: '',
    cvv: '',
    holder: '',
  });
  const [hidden, setHidden] = useState(true);
  const set = (key, format) => value =>
    setForm(prev => ({ ...prev, [key]: format ? format(value) : value }));

  const proceed = () => {
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      Alert.alert('Email', 'Please enter a valid email address.');
      return;
    }
    if (form.card.replace(/\s/g, '').length < 16) {
      Alert.alert('Card number', 'Please enter your 16-digit card number.');
      return;
    }
    if (form.expiry.length < 5 || form.cvv.length < 3) {
      Alert.alert('Card details', 'Please enter the expiry date and CVV.');
      return;
    }
    navigation.navigate('confirmPayment', {
      ...params,
      cardLast4: form.card.slice(-4),
      holder: form.holder,
    });
  };

  return (
    <ScreenContainer statusBarColor="#FFFFFF" scroll={false}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} style={styles.back}>
          <BackNavyShort />
        </BackButton>
        <Text style={styles.title}>Payments Details</Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <FormField
          label="Email*"
          icon={<EmailGrey />}
          value={form.email}
          onChangeText={set('email')}
          placeholder="abc@gmail.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          style={styles.firstField}
          labelStyle={styles.label}
          boxStyle={styles.box}
          inputStyle={styles.input}
        />
        <FormField
          label="Password*"
          icon={<UnlockGrey />}
          value={form.password}
          onChangeText={set('password')}
          placeholder="•••••••••"
          secureTextEntry={hidden}
          autoCapitalize="none"
          style={styles.field}
          labelStyle={styles.label}
          boxStyle={[styles.box, styles.boxPassword]}
          inputStyle={[styles.input, styles.inputDots]}
          right={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
              hitSlop={10}
              onPress={() => setHidden(h => !h)}>
              <EyeIcon visible={!hidden} />
            </Pressable>
          }
        />
        <FormField
          label="Card Number*"
          value={form.card}
          onChangeText={set('card', formatCard)}
          placeholder="XXXX XXXX XXXX XXXX"
          keyboardType="number-pad"
          maxLength={19}
          style={styles.field}
          labelStyle={styles.label}
          boxStyle={[styles.box, styles.boxCard]}
          inputStyle={styles.input}
        />
        <View style={[styles.field, styles.row]}>
          <FormField
            label="Expiry Date*"
            value={form.expiry}
            onChangeText={set('expiry', formatExpiry)}
            placeholder="MM/YY"
            keyboardType="number-pad"
            maxLength={5}
            style={styles.half}
            labelStyle={styles.label}
            boxStyle={[styles.box, styles.boxSmall]}
            inputStyle={[styles.input, styles.inputCenter]}
          />
          <FormField
            label="CVV*"
            value={form.cvv}
            onChangeText={set('cvv', v => v.replace(/\D/g, '').slice(0, 4))}
            placeholder="XXX"
            keyboardType="number-pad"
            secureTextEntry
            maxLength={4}
            style={styles.half}
            labelStyle={styles.label}
            boxStyle={[styles.box, styles.boxSmall]}
            inputStyle={[styles.input, styles.inputCenter]}
          />
        </View>
        <FormField
          label="Card Holder Name"
          icon={<PersonNavy />}
          value={form.holder}
          onChangeText={set('holder')}
          placeholder="Jack Henry"
          placeholderTextColor="#053F5C"
          autoCapitalize="words"
          style={styles.field}
          labelStyle={styles.label}
          boxStyle={[styles.box, styles.boxHolder]}
          inputStyle={[styles.input, styles.inputHolder]}
        />

        <PillButton
          title="Proceed to Payment"
          testID="proceed-to-payment"
          onPress={proceed}
          inline
          style={styles.proceed}
        />
        <PillButton
          title="Cancel"
          onPress={() => navigation.goBack()}
          variant="secondary"
          inline
          style={styles.cancel}
        />
      </ScrollView>

      <PatientTabBar navigation={navigation} />
    </ScreenContainer>
  );
}
