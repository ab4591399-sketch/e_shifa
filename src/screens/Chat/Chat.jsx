import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import colors from '../../theme/colors';
import { BackButton, ScreenContainer } from '../../shared/AuthComponents';
import BackWhite from '../../../public/icons/booking/back_white.svg';
import VideoWhite from '../../../public/icons/booking/video_white.svg';
import PhoneCallWhite from '../../../public/icons/booking/phone_call_white.svg';
import MoreVerticalWhite from '../../../public/icons/booking/more_vertical_white.svg';
import AttachWhite from '../../../public/icons/booking/attach_white.svg';
import EmojiWhite from '../../../public/icons/booking/emoji_white.svg';
import MicWhite from '../../../public/icons/booking/mic_white.svg';
import SendWhite from '../../../public/icons/booking/send_white.svg';
import TailSent from '../../../public/icons/booking/tail_sent.svg';
import TailReceived from '../../../public/icons/booking/tail_received.svg';
import styles, { screenGradient } from './Chat.styles';

const DEFAULT_AVATAR = require('../../../public/images/booking/avatar_dr_hina.png');

// Dummy conversation from the design ('me' = patient, right/navy bubbles).
const MESSAGES = [
  {
    id: '1',
    from: 'me',
    time: '10:31 AM',
    text: "Hi, Doctor. I've been experiencing headaches since yesterday.",
  },
  {
    id: '2',
    from: 'them',
    time: '10:32 AM',
    text: "I'm sorry to hear that. Could you tell me if you also have a fever or dizziness?",
  },
  {
    id: '3',
    from: 'me',
    time: '10:33 AM',
    text: "I have a mild headache, and sometimes I feel a little dizzy. I don't have a fever.",
  },
  {
    id: '4',
    from: 'them',
    time: '10:34 AM',
    text: "I'm sorry to hear that. Could you tell me if you also have a fever or dizziness?",
  },
  {
    id: '5',
    from: 'me',
    time: '10:35 AM',
    text: 'I understand. Have you been getting enough sleep and drinking enough water lately?',
  },
  {
    id: '6',
    from: 'them',
    time: '10:36 AM',
    text: "I've been sleeping late and probably haven't been drinking enough water.",
  },
  {
    id: '7',
    from: 'me',
    time: '10:35 AM',
    text: "Thank you for sharing that. Please try to stay hydrated and get adequate rest. I'd also like to ask a few more questions to understand your symptoms better.",
  },
  {
    id: '8',
    from: 'them',
    time: '10:38 AM',
    text: "Sure, Doctor. Please let me know if there's anything else I should do.",
  },
];

function formatTime(date) {
  const h = date.getHours();
  const m = `${date.getMinutes()}`.padStart(2, '0');
  return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`;
}

function Message({ message }) {
  const mine = message.from === 'me';
  return (
    <View style={[styles.messageRow, mine ? styles.rowMine : styles.rowTheirs]}>
      <Text style={styles.time}>
        {message.time}
      </Text>
      <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleTheirs]}>
        <Text
          style={mine ? styles.textMine : styles.textTheirs}>
          {message.text}
        </Text>
        <View style={mine ? styles.tailMine : styles.tailTheirs}>
          {mine ? <TailSent /> : <TailReceived />}
        </View>
      </View>
    </View>
  );
}

// Figma: "Specific Chat" (patient variant, Specific Chat-1.png)
export default function Chat({ navigation, params = {} }) {
  const name = params?.name || 'Dr. Hina';
  const avatar = params?.avatar || DEFAULT_AVATAR;
  const [messages, setMessages] = useState(MESSAGES);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);

  const send = () => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    setMessages(current => [
      ...current,
      { id: `${Date.now()}`, from: 'me', time: formatTime(new Date()), text },
    ]);
    setDraft('');
  };

  const call = kind =>
    Alert.alert(`${kind} call`, `Calling ${name} is not available yet.`);

  return (
    <ScreenContainer
      scroll={false}
      gradient={screenGradient}
      headerStyle={styles.headerBar}
      header={
        <View style={styles.header}>
          <BackButton onPress={() => navigation.goBack()} style={styles.back}>
            <BackWhite />
          </BackButton>
          <Image source={avatar} style={styles.avatar} />
          <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Video call"
              hitSlop={8}
              onPress={() => call('Video')}>
              <VideoWhite />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voice call"
              hitSlop={8}
              onPress={() => call('Voice')}>
              <PhoneCallWhite />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="More options"
              hitSlop={10}
              style={styles.more}>
              <MoreVerticalWhite />
            </Pressable>
          </View>
        </View>
      }>
      <ScrollView
        ref={scrollRef}
        style={styles.flex}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd()}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.today}>
          <Text style={styles.todayText}>Today</Text>
        </View>
        {messages.map(message => (
          <Message key={message.id} message={message} />
        ))}
      </ScrollView>

      <View style={styles.composer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Attach file"
          hitSlop={6}>
          <AttachWhite />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Emoji"
          hitSlop={6}>
          <EmojiWhite />
        </Pressable>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Message..."
          placeholderTextColor={colors.white}
          accessibilityLabel="Message"
          returnKeyType="send"
          onSubmitEditing={send}
          style={styles.input}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={draft.trim() ? 'Send message' : 'Voice message'}
          testID="chat-send"
          hitSlop={8}
          onPress={send}
          style={styles.sendButton}>
          {draft.trim() ? <SendWhite /> : <MicWhite />}
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
