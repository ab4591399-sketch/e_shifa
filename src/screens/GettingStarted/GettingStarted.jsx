import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Brand from '../../shared/Brand';
import styles from './GettingStarted.styles';

export default function GettingStarted({ onContinue }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Brand />
        <View style={styles.stepPill}>
          <View style={styles.activeDot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
      <View style={styles.hero}>
        <Image
          source={require('../../../public/get_started.png')}
          style={styles.heroImage}
          resizeMode="contain"
        />
        <View style={styles.heroBadge}>
          <Image
            source={require('../../../public/check_contaner.png')}
            style={styles.badgeIcon}
            resizeMode="contain"
          />
          <Text style={styles.badgeText}>Care that comes to you</Text>
        </View>
      </View>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>YOUR HEALTH, MADE EASIER</Text>
        <Text style={styles.title}>
          Healthcare, right{'\n'}at your fingertips.
        </Text>
        <Text style={styles.description}>
          Connect with trusted doctors and get the care you need, wherever you
          are.
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Get started"
        testID="get-started"
        onPress={onContinue}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Get started</Text>
        <Text style={styles.buttonArrow}>→</Text>
      </Pressable>
      <Text style={styles.footer}>Trusted care. A healthier you.</Text>
    </SafeAreaView>
  );
}
