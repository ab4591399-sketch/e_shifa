import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';

export default function Brand() {
  return (
    <View style={styles.brand}>
      <Image source={require('../../public/Splash.png')} style={styles.logo} />
      <View>
        <Text style={styles.name}>eSHIFA</Text>
        <Text style={styles.tagline}>Virtual Clinic</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  logo: { width: 42, height: 40, resizeMode: 'contain' },
  name: { color: colors.ink, fontSize: 15, fontWeight: '800', letterSpacing: 0.5 },
  tagline: { color: colors.muted, fontSize: 9, marginTop: 1 },
});
