import React from 'react';
import { Text, View } from 'react-native';
import Brand from '../../shared/Brand';
import styles from './Dashboard.styles';

export default function Dashboard() {
  return (
    <View style={styles.screen}>
      <Brand />
      <Text style={styles.title}>Welcome to eShifa</Text>
      <Text style={styles.subtitle}>Your dashboard preview</Text>
    </View>
  );
}
