import React, { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import {
  NavyList,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import styles from './Theme.styles';

const THEMES = ['Dark', 'Light', 'System'];

const PREVIEWS = [
  {
    key: 'Light',
    label: 'Light View',
    image: require('../../../public/images/settings/theme_light_preview.png'),
    hitStyle: styles.lightHit,
    imageStyle: styles.lightImage,
    barStyle: styles.lightBar,
  },
  {
    key: 'Dark',
    label: 'Dark View',
    image: require('../../../public/images/settings/theme_dark_preview.png'),
    hitStyle: styles.darkHit,
    imageStyle: styles.darkImage,
    barStyle: styles.darkBar,
  },
];

// Figma: "Theme" (UI state only; no app-wide theming yet)
export default function Theme({ navigation, params = {} }) {
  const [theme, setTheme] = useState(params.theme || 'Dark');

  return (
    <SettingsScreen
      navigation={navigation}
      header={
        <SettingsHeader
          title="Theme"
          onBack={() => navigation.goBack()}
          style={styles.header}
          rowStyle={styles.headerRow}
          logoStyle={styles.logo}
        />
      }>
      <NavyList
        mode="radio"
        style={styles.list}
        items={THEMES.map(item => ({
          key: item,
          label: item,
          testID: `theme-${item.toLowerCase()}`,
          selected: theme === item,
          onPress: () => setTheme(item),
        }))}
      />

      <View style={styles.previews}>
        {PREVIEWS.map(preview => (
          <Pressable
            key={preview.key}
            accessibilityRole="radio"
            accessibilityState={{ selected: theme === preview.key }}
            accessibilityLabel={preview.label}
            onPress={() => setTheme(preview.key)}
            style={[styles.previewHit, preview.hitStyle]}>
            <Image source={preview.image} style={preview.imageStyle} />
            <View style={[styles.bar, preview.barStyle]}>
              <Text style={styles.barText}>{preview.label}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </SettingsScreen>
  );
}
