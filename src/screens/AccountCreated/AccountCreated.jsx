import React from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Brand from '../../shared/Brand';
import { AuthButton } from '../../shared/AuthComponents';
import styles from './AccountCreated.styles';

export default function AccountCreated({ onContinue }) {
  return (
    <SafeAreaView style={styles.screen}>
      <Brand />
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Image
            source={require('../../../public/check_contaner.png')}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.eyebrow}>YOU’RE ALL SET</Text>
        <Text style={styles.title}>Account created!</Text>
        <Text style={styles.description}>
          Your eShifa profile is ready. Verify your email to finish setting up
          your account.
        </Text>
      </View>
      <View style={styles.bottom}>
        <AuthButton title="Verify your account" onPress={onContinue} />
        <Text style={styles.footer}>Welcome to eShifa</Text>
      </View>
    </SafeAreaView>
  );
}
