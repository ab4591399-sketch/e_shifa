import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import {
  BackButton,
  CroppedImage,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { ArrowShortWhite, BackNavyShort } from '../../shared/icons';
import styles, { otpGradient, illustrationCrop } from './VerifyAccount.styles';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 60;

const formatTimer = seconds => `00:${String(seconds).padStart(2, '0')}`;

// Figma: "Screen 3 OTP Verification" (shared by patient and doctor flows)
export default function VerifyAccount({
  contact,
  channel = 'phone',
  onBack,
  onVerify,
}) {
  const inputRef = useRef(null);
  const [code, setCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return undefined;
    }
    const timer = setTimeout(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const verify = () => {
    if (code.length < CODE_LENGTH) {
      Alert.alert('Enter verification code', 'Please enter the 6-digit code we sent.');
      return;
    }
    onVerify();
  };

  const resend = () => {
    if (secondsLeft > 0) {
      return;
    }
    setCode('');
    setSecondsLeft(RESEND_SECONDS);
  };

  return (
    <ScreenContainer
      gradient={otpGradient}
      header={
        <View style={styles.backRow}>
          <BackButton onPress={onBack} style={styles.back}>
            <BackNavyShort />
          </BackButton>
        </View>
      }>

      <CroppedImage
        source={require('../../../public/images/otp_verify.png')}
        crop={illustrationCrop}
        style={styles.illustration}
      />

      <Text style={styles.title}>Verify Your Account</Text>
      <Text style={styles.description}>
        {`We’ve sent a 6-digit verification code to\n${contact}`}
      </Text>

      <Pressable
        accessibilityLabel="Verification code"
        onPress={() => inputRef.current?.focus()}
        style={styles.codeRow}>
        {Array.from({ length: CODE_LENGTH }, (_, index) => (
          <View key={index} style={styles.codeBox}>
            <Text style={styles.codeDigit}>{code[index] || ''}</Text>
          </View>
        ))}
        <TextInput
          ref={inputRef}
          testID="otp-input"
          value={code}
          onChangeText={value =>
            setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH))
          }
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          maxLength={CODE_LENGTH}
          caretHidden
          style={styles.hiddenInput}
        />
      </Pressable>

      <Text style={styles.hint}>{`Enter the code sent to your ${channel}`}</Text>

      <PillButton
        title="Verify & Continue"
        testID="verify-continue"
        onPress={verify}
        style={styles.button}
        textStyle={styles.buttonText}
        rightIcon={<ArrowShortWhite />}
        rightIconStyle={styles.buttonIcon}
      />

      <Text style={styles.noCode}>Didn’t receive the code?</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Resend code"
        disabled={secondsLeft > 0}
        onPress={resend}
        hitSlop={8}>
        <Text style={styles.resend}>
          <Text style={styles.resendAction}>Resend Code</Text>
          {secondsLeft > 0 ? `   (${formatTimer(secondsLeft)})` : ''}
        </Text>
      </Pressable>
    </ScreenContainer>
  );
}
