import React, { useState } from 'react';
import { Image, View } from 'react-native';
import {
  NavyList,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import styles from './Languages.styles';

const LANGUAGES = ['English', 'Urdu', 'Arabic'];

// Figma: "Languages"
export default function Languages({ navigation, params = {} }) {
  const [language, setLanguage] = useState(params.language || 'English');

  return (
    <SettingsScreen
      navigation={navigation}
      header={
        <SettingsHeader title="Language" onBack={() => navigation.goBack()} />
      }>
      <NavyList
        mode="radio"
        items={LANGUAGES.map(item => ({
          key: item,
          label: item,
          testID: `language-${item.toLowerCase()}`,
          selected: language === item,
          onPress: () => setLanguage(item),
        }))}
      />
      <View style={styles.illustrationBox}>
        <Image
          source={require('../../../public/images/settings/languages_girl.png')}
          resizeMode="contain"
          style={styles.illustration}
        />
      </View>
    </SettingsScreen>
  );
}
