import React from 'react';
import { Pressable, StatusBar, Text, View } from 'react-native';
import styles from './LogoutConfirm.styles';

// Figma: "Sidebar > Logout" (64:293) — logout confirmation dialog over a dimmed screen.
export default function LogoutConfirm({ navigation }) {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Dismiss"
        onPress={() => navigation.goBack()}
        style={styles.scrim}
      />
      <View accessibilityRole="alert" style={styles.dialog}>
        <Text style={styles.title}>Are you sure?</Text>
        <Text style={styles.message}>
          {'Your session on this device will end after\nlogging out.'}
        </Text>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel"
            testID="logout-cancel"
            hitSlop={10}
            onPress={() => navigation.goBack()}
            style={({ pressed }) => pressed && styles.pressed}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Okay, log out"
            testID="logout-confirm"
            onPress={() => navigation.logout()}
            style={({ pressed }) => [styles.okay, pressed && styles.pressed]}>
            <Text style={styles.okayText}>Okay</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
