import React, { useState } from 'react';
import { Alert, Text, TextInput } from 'react-native';
import { PillButton } from '../../shared/AuthComponents';
import { FormScreen } from '../../shared/Settings2Components';
import styles from './ReportProblem.styles';

// Figma: "Report a Problem" (253:1781)
export default function ReportProblem({ navigation }) {
  const [message, setMessage] = useState('');

  const submit = () => {
    if (!message.trim()) {
      Alert.alert('Report a Problem', 'Please describe the problem first.');
      return;
    }
    Alert.alert(
      'Report sent',
      'Thanks for letting us know. Our support team will get back to you soon.',
      [{ text: 'OK', onPress: () => navigation.goBack() }],
    );
  };

  return (
    <FormScreen navigation={navigation} title="Report a Problem">
      <Text style={styles.subtitle}>
        Tell us what went wrong and our support team will look into it.
      </Text>
      <TextInput
        accessibilityLabel="Problem description"
        testID="report-problem-input"
        style={styles.input}
        placeholder="Write your message here!"
        placeholderTextColor="#28405C"
        multiline
        textAlignVertical="top"
        value={message}
        onChangeText={setMessage}
      />
      <PillButton
        title="Report"
        testID="report-problem-submit"
        onPress={submit}
        style={styles.cta}
      />
    </FormScreen>
  );
}
