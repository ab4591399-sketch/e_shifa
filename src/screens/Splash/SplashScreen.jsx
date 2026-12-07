import React from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './SplashScreen.styles';

export default function SplashScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.center}>
        <Image
          source={require('../../../public/Splash.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.tagline}>Virtual Clinic</Text>
      </View>
      <Text style={styles.footer}>Trusted care, wherever you are</Text>
    </SafeAreaView>
  );
}
