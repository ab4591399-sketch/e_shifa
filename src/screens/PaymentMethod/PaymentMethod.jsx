import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { BackArrowBlack } from '../../shared/icons';
import CreditCard from '../../../public/icons/commerce/credit_card_navy.svg';
import BankIcon from '../../../public/icons/commerce/bank_grey.svg';
import ChevronRight from '../../../public/icons/commerce/chevron_right_white.svg';
import ChevronRightNavy from '../../../public/icons/commerce/chevron_right_navy.svg';
import { s } from '../../theme/scale';
import styles from './PaymentMethod.styles';

// The Figma frame shows the card method; the bank entry leads to
// "Add Bank Account" (shown in Figma as a sheet over this screen).
const METHODS = [
  {
    key: 'card',
    title: 'Payment Method',
    subtitle: 'Pay via Card',
    icon: <CreditCard />,
    route: 'payment',
  },
  {
    key: 'bank',
    title: 'Bank Account',
    subtitle: 'Add bank account',
    icon: <BankIcon />,
    route: 'addBankAccount',
  },
];

// Figma: "Payment Method"
export default function PaymentMethod({ navigation, params = {} }) {
  const [selected, setSelected] = useState(params.method || 'card');

  const choose = method => {
    setSelected(method.key);
    navigation.navigate(method.route, { ...params, method: method.key });
  };

  return (
    <ScreenContainer backgroundColor="#F3FCFD" statusBarColor="#FFFFFF" scroll={false}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <BackButton onPress={() => navigation.goBack()} style={styles.back}>
            <BackArrowBlack />
          </BackButton>
          <Text style={styles.title}>Payment</Text>
        </View>
        <EShifaLogo width={s(56)} height={s(48)} />
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}>
        {METHODS.map(method => {
          const active = method.key === selected;
          return (
            <Pressable
              key={method.key}
              testID={`payment-method-${method.key}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${method.title}, ${method.subtitle}`}
              onPress={() => choose(method)}
              style={({ pressed }) => [
                styles.method,
                !active && styles.methodIdle,
                pressed && styles.pressed,
              ]}>
              <View style={styles.methodIcon}>{method.icon}</View>
              <View style={styles.methodCopy}>
                <Text style={[styles.methodTitle, !active && styles.idleTitle]}>
                  {method.title}
                </Text>
                <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
              </View>
              {active ? <ChevronRight /> : <ChevronRightNavy />}
            </Pressable>
          );
        })}
      </ScrollView>

      <PatientTabBar navigation={navigation} />
    </ScreenContainer>
  );
}
