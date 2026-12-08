import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import {
  BackArrow,
  ChevronRightNavy,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import GlobeIcon from '../../../public/icons/settings/globe.svg';
import TshirtIcon from '../../../public/icons/settings/tshirt.svg';
import TextIcon from '../../../public/icons/settings/text_t.svg';
import styles from './AppPreferences.styles';

const OPTIONS = [
  {
    key: 'languages',
    title: 'Language',
    description: 'Choose your preferred app language.',
    icon: <GlobeIcon />,
  },
  {
    key: 'theme',
    title: 'Theme',
    description: 'Choose between light, dark, or system theme.',
    icon: <TshirtIcon />,
  },
  {
    key: 'fontSize',
    title: 'Font Size',
    description: 'Adjust the text size for better readability.',
    icon: <TextIcon />,
  },
];

// Figma: "App Preferences"
export default function AppPreferences({ navigation }) {
  return (
    <SettingsScreen
      navigation={navigation}
      header={
        <SettingsHeader
          title="App Preferences"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrow width={16} height={15} />}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          titleStyle={styles.title}
          logoWidth={81}
          logoHeight={68.5}
          logoStyle={styles.logo}>
          <View style={styles.headerBand} />
        </SettingsHeader>
      }>
      {OPTIONS.map((option, index) => (
        <Pressable
          key={option.key}
          accessibilityRole="button"
          accessibilityLabel={option.title}
          testID={`preferences-${option.key}`}
          onPress={() => navigation.navigate(option.key)}
          style={({ pressed }) => [
            styles.row,
            index < OPTIONS.length - 1 && styles.rowDivider,
            pressed && styles.pressed,
          ]}>
          <View style={styles.tile}>{option.icon}</View>
          <View style={styles.copy}>
            <Text style={styles.rowTitle}>{option.title}</Text>
            <Text style={styles.rowText}>{option.description}</Text>
          </View>
          <View style={styles.chevron}>
            <ChevronRightNavy width={9} height={17} />
          </View>
        </Pressable>
      ))}

      <View style={styles.illustrationBox}>
        <Image
          source={require('../../../public/images/settings/app_preferences_girl.png')}
          resizeMode="contain"
          style={styles.illustration}
        />
      </View>
    </SettingsScreen>
  );
}
