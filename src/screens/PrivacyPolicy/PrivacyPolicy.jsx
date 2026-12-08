import React from 'react';
import { Linking, Text, View } from 'react-native';
import {
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { BackNavy } from '../../shared/icons';
import { SettingsHeader } from '../../shared/SettingsComponents';
import { POLICY_BLOCKS } from './PrivacyPolicy.data';
import styles, { headerGradient } from './PrivacyPolicy.styles';

function Block({ block }) {
  const offset = [
    block.intro ? styles.introInset : styles.inset,
    { marginTop: block.mt },
  ];
  switch (block.type) {
    case 'h':
      return <Text style={[styles.heading, offset]}>{block.text}</Text>;
    case 'link':
      return (
        <Text
          accessibilityRole="link"
          onPress={() => Linking.openURL(block.text)}
          style={[styles.link, offset, block.nudge && styles.linkNudge]}>
          {block.text}
        </Text>
      );
    case 'li':
      return (
        <View
          style={[block.tight ? styles.listTight : styles.list, { marginTop: block.mt }]}>
          {block.items.map(item => (
            <View key={item} style={styles.listRow}>
              <Text style={[styles.bullet, block.tight && styles.bulletTight]}>
                •
              </Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      );
    default:
      return <Text style={[styles.body, offset]}>{block.text}</Text>;
  }
}

// Figma: "Privacy policy" (27:2) - long scrolling legal text.
export default function PrivacyPolicy({ navigation }) {
  return (
    <ScreenContainer
      headerStyle={styles.topBar}
      header={
        <SettingsHeader
          title="Privacy Policy"
          onBack={() => navigation.goBack()}
          backIcon={<BackNavy />}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          titleStyle={styles.headerTitle}
          logoWidth={56}
          logoHeight={48}
          logoStyle={styles.logo}
        />
      }>
      <View style={styles.bodyWrap}>
        <View style={styles.gradient}>
          <GradientFill {...headerGradient} />
        </View>
        {POLICY_BLOCKS.map((block, index) => (
          <Block key={`${block.type}-${index}`} block={block} />
        ))}
        <View style={styles.divider} />
        <PillButton
          title="Continue"
          testID="privacy-policy-continue"
          onPress={() => navigation.goBack()}
          style={styles.cta}
        />
      </View>
    </ScreenContainer>
  );
}
