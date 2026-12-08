import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  NavyList,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import styles from './FontSize.styles';

const SIZES = ['Small', 'Medium', 'Large'];

// "Aa" samples drawn under the list (label = the size the design advertises).
const SAMPLES = [
  { key: 'Small', label: '16px', sampleStyle: styles.sampleSmall, labelStyle: styles.labelSmall },
  { key: 'Medium', label: '36px', sampleStyle: styles.sampleMedium, labelStyle: styles.labelMedium },
  { key: 'Large', label: '52px', sampleStyle: styles.sampleLarge, labelStyle: styles.labelLarge },
];

// Figma: "Font Size" (UI state only)
export default function FontSize({ navigation, params = {} }) {
  const [size, setSize] = useState(params.fontSize || 'Small');

  return (
    <SettingsScreen
      navigation={navigation}
      header={
        <SettingsHeader
          title="Font Size"
          onBack={() => navigation.goBack()}
          style={styles.header}
          rowStyle={styles.headerRow}
          logoStyle={styles.logo}
        />
      }>
      <NavyList
        mode="radio"
        style={styles.list}
        items={SIZES.map(item => ({
          key: item,
          label: item,
          testID: `font-size-${item.toLowerCase()}`,
          selected: size === item,
          onPress: () => setSize(item),
        }))}
      />

      <View style={styles.samples}>
        {SAMPLES.map(sample => (
          <View key={sample.key} style={styles.column}>
            <Text numberOfLines={1} style={[styles.sample, sample.sampleStyle]}>
              Aa
            </Text>
            <Text style={[styles.label, sample.labelStyle]}>{sample.label}</Text>
          </View>
        ))}
      </View>
    </SettingsScreen>
  );
}
