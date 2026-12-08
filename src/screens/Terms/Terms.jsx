import React from 'react';
import { Text, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { ArrowRightBoldWhite } from '../../shared/icons';
import ArrowBackLight from '../../../public/icons/commerce/arrow_back_light.svg';
import DocumentIcon from '../../../public/icons/commerce/terms_document.svg';
import ShieldIcon from '../../../public/icons/commerce/terms_shield.svg';
import HeartIcon from '../../../public/icons/commerce/terms_heart.svg';
import LockIcon from '../../../public/icons/commerce/terms_lock.svg';
import { s } from '../../theme/scale';
import styles, { fadeGradient } from './Terms.styles';

// Content kept as data so it can come from the CMS/API later.
const SECTIONS = [
  {
    key: 'intro',
    title: '1. Introduction',
    icon: <DocumentIcon />,
    body: 'These Terms and Conditions govern your use of\nthe eShifa application and services. By accessing\nor using our services, you agree to be bound by\nthese terms.',
  },
  {
    key: 'responsibilities',
    title: '2. User Responsibilities',
    icon: <ShieldIcon />,
    bullets: [
      'You are responsible for maintaining the\nconfidentiality of your account.',
      'You agree not to misuse the platform or\nits services.',
    ],
  },
  {
    key: 'use',
    title: '3. Use of Services',
    icon: <HeartIcon />,
    body: 'Our services are for personal and non-\ncommercial use only. You agree not to copy,\ndistribute, or misuse any content or features\nprovided by eShifa.',
  },
  {
    key: 'privacy',
    title: '4. Privacy',
    icon: <LockIcon />,
    body: 'We respect your privacy. Your personal\ninformation will be handled according to our\nPrivacy Policy.',
  },
];

function Section({ section }) {
  return (
    <>
      <View style={styles.section}>
        <View style={styles.iconCircle}>{section.icon}</View>
        <View style={styles.sectionCopy}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.body ? (
            <Text style={styles.sectionBody}>{section.body}</Text>
          ) : null}
          {section.bullets ? (
            <View style={styles.bullets}>
              {section.bullets.map(item => (
                <View key={item} style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.sectionBody}>{item}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      </View>
      <View style={styles.divider} />
    </>
  );
}

// Figma: "Terms and Condition"
export default function Terms({ navigation }) {
  return (
    <ScreenContainer
      headerStyle={styles.headerBar}
      header={
        <View style={styles.heroTop}>
          <BackButton onPress={() => navigation.goBack()} style={styles.back}>
            <ArrowBackLight />
          </BackButton>
          <EShifaLogo variant="white" width={s(52)} height={s(44)} />
        </View>
      }>
      <View style={styles.hero}>
        <Text style={styles.title}>Terms and Conditions</Text>
        <Text style={styles.subtitle}>
          {'Please read our terms and conditions carefully\nbefore using the app.'}
        </Text>
      </View>

      <View style={styles.sheet}>
        <View pointerEvents="none" style={styles.fade}>
          <GradientFill {...fadeGradient} />
        </View>
        {SECTIONS.map(section => (
          <Section key={section.key} section={section} />
        ))}
        <PillButton
          title="Continue"
          testID="terms-continue"
          onPress={() => navigation.goBack()}
          style={styles.cta}
          rightIcon={<ArrowRightBoldWhite />}
        />
      </View>
    </ScreenContainer>
  );
}
