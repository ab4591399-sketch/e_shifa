import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import {
  BackButton,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import { BottomFade } from '../../shared/CommerceComponents';
import { ArrowRightBoldWhite, BackNavy } from '../../shared/icons';
import CartNavy from '../../../public/icons/commerce/cart_navy.svg';
import CartWhite from '../../../public/icons/commerce/cart_white.svg';
import styles from './OrderHistory.styles';

const TABS = ['All', 'Pending', 'Verified', 'In Progress', 'Completed'];

// Dummy data: replace with the orders API. Each order: { id, status, ... }.
const ORDERS = [];

// Figma: "Order History"
export default function OrderHistory({ navigation, params = {} }) {
  const [tab, setTab] = useState(params.tab || 'All');
  const orders =
    tab === 'All' ? ORDERS : ORDERS.filter(order => order.status === tab);

  return (
    <ScreenContainer scroll={false}>
      <BottomFade height={153} />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <BackButton onPress={() => navigation.goBack()}>
            <BackNavy />
          </BackButton>
          <Text style={styles.headerTitle}>Orders History</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open pharmacy"
          hitSlop={10}
          onPress={() => navigation.navigate('pharmacy')}>
          <CartNavy />
        </Pressable>
      </View>

      <View style={styles.tabsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}>
          {TABS.map(item => {
            const active = item === tab;
            return (
              <Pressable
                key={item}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                accessibilityLabel={item}
                onPress={() => setTab(item)}
                style={[styles.tab, active && styles.tabActive]}>
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}>
        {orders.length ? null : (
          <>
            <Image
              source={require('../../../public/images/commerce/no_orders.png')}
              style={styles.illustration}
            />
            <Text style={styles.emptyTitle}>No Orders Found</Text>
            <Text style={styles.emptyText}>
              {'You don’t have any order yet.\nExplore our services and place your first order\nfor a healthier tomorrow.'}
            </Text>
            <PillButton
              title="Explore Services"
              testID="explore-services"
              onPress={() => navigation.navigate('pharmacy')}
              style={styles.cta}
              textStyle={styles.ctaText}
              leftIcon={<CartWhite />}
              rightIcon={<ArrowRightBoldWhite />}
            />
          </>
        )}
      </ScrollView>

      <PatientTabBar navigation={navigation} />
    </ScreenContainer>
  );
}
