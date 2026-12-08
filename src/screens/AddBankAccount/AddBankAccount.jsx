import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { FormField } from '../../shared/CommerceComponents';
import { OptionSheet } from '../../shared/Pickers';
import { AccountGrey, ArrowShortWhite, BackBlack } from '../../shared/icons';
import { s } from '../../theme/scale';
import BankIcon from '../../../public/icons/commerce/bank_grey.svg';
import ListNumbered from '../../../public/icons/commerce/list_numbered_grey.svg';
import PhoneMobile from '../../../public/icons/commerce/phone_mobile_grey.svg';
import ChevronDown from '../../../public/icons/commerce/chevron_down_black.svg';
import styles from './AddBankAccount.styles';

// Dummy data: replace with the supported-banks API.
const BANKS = [
  'HBL',
  'Meezan Bank',
  'UBL',
  'MCB',
  'Allied Bank',
  'Bank Alfalah',
  'Standard Chartered',
  'Faysal Bank',
  'Bank Al Habib',
  'JS Bank',
];

// Figma: "Add Bank Account" (shown as a sheet in Figma; a full page here).
export default function AddBankAccount({ navigation, params = {} }) {
  const [bank, setBank] = useState(params.bank || '');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [form, setForm] = useState({ holder: '', account: '', iban: '', mobile: '' });
  const set = key => value => setForm(prev => ({ ...prev, [key]: value }));

  const fieldProps = {
    placeholderTextColor: '#28405C',
    style: styles.field,
    labelStyle: styles.label,
    boxStyle: styles.box,
    inputStyle: styles.input,
  };

  const save = () => {
    if (!bank) {
      Alert.alert('Bank name', 'Please select your bank.');
      return;
    }
    if (!form.holder.trim()) {
      Alert.alert('Account holder', 'Please enter the account holder name.');
      return;
    }
    Alert.alert(
      'Bank account saved',
      `${bank} has been added to your payment methods.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }],
    );
  };

  return (
    <ScreenContainer
      headerStyle={styles.headerBar}
      header={
        <View style={styles.header}>
          <BackButton onPress={() => navigation.goBack()} style={styles.back}>
            <BackBlack />
          </BackButton>
          <Text numberOfLines={1} style={styles.title}>
            Add Bank Account
          </Text>
          <EShifaLogo width={s(56)} height={s(48)} />
        </View>
      }>
      <Text style={styles.subtitle}>Your saved payment methods.</Text>

      <View style={styles.form}>
        <View style={styles.firstField}>
          <Text style={styles.label}>Bank Name*</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Select bank"
            onPress={() => setPickerOpen(true)}
            style={styles.select}>
            <BankIcon />
            <Text style={styles.selectText}>{bank || 'Select Bank'}</Text>
            <ChevronDown />
          </Pressable>
        </View>

        <FormField
          {...fieldProps}
          label="Account Holder Name*"
          icon={<AccountGrey />}
          value={form.holder}
          onChangeText={set('holder')}
          placeholder="Jack Henry"
          autoCapitalize="words"
        />
        <FormField
          {...fieldProps}
          label="Account Number"
          icon={<ListNumbered />}
          value={form.account}
          onChangeText={set('account')}
          placeholder="1234567890123"
          keyboardType="number-pad"
        />
        <FormField
          {...fieldProps}
          label="IBAN"
          icon={<BankIcon />}
          value={form.iban}
          onChangeText={set('iban')}
          placeholder="PK36SCBL0000001123456702"
          autoCapitalize="characters"
        />
        <FormField
          {...fieldProps}
          label="Mobile Number"
          icon={<PhoneMobile />}
          value={form.mobile}
          onChangeText={set('mobile')}
          placeholder="03XXXXXXXXX"
          keyboardType="phone-pad"
        />
      </View>

      <PillButton
        title="Save Bank Account"
        testID="save-bank-account"
        onPress={save}
        style={styles.cta}
        rightIcon={<ArrowShortWhite />}
      />

      <OptionSheet
        visible={pickerOpen}
        title="Select Bank"
        options={BANKS}
        selected={bank}
        onSelect={setBank}
        onClose={() => setPickerOpen(false)}
      />
    </ScreenContainer>
  );
}
