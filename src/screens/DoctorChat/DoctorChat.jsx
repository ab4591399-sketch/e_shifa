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
import { BackButton, ScreenContainer } from '../../shared/AuthComponents';
import BackWhite from '../../../public/icons/doctor2/back_white.svg';
import VideoIcon from '../../../public/icons/doctor2/video_white.svg';
import PhoneIcon from '../../../public/icons/doctor2/phone_call_white.svg';
import MoreIcon from '../../../public/icons/doctor2/more_vert_white.svg';
import ClipIcon from '../../../public/icons/doctor2/paperclip_white.svg';
import EmojiIcon from '../../../public/icons/doctor2/emoji_white.svg';
import MicIcon from '../../../public/icons/doctor2/mic_white.svg';
import TailIncoming from '../../../public/icons/doctor2/tail_incoming.svg';
import TailOutgoing from '../../../public/icons/doctor2/tail_outgoing.svg';
import { s } from '../../theme/scale';
import styles, { backgroundGradient } from './DoctorChat.styles';

const DEFAULT_AVATAR = require('../../../public/images/doctor2/chat_header_ayesha.png');

// Dummy conversation (replace with the messages API).
// `fromMe` = sent by the doctor (dark bubble on the right).
const INITIAL_MESSAGES = [
  { id: 'm1', fromMe: false, time: '10:30 AM', text: 'Doctor, I’ve had a cough for three days.' },
  { id: 'm2', fromMe: true, time: '10:31 AM', text: 'Have you experienced any fever or difficulty breathing?' },
  { id: 'm3', fromMe: false, time: '10:32 AM', text: 'I have a mild fever, but no difficulty breathing.' },
  { id: 'm4', fromMe: true, time: '10:33 AM', text: 'I understand. Is your cough dry, or are you coughing up mucus?' },
  { id: 'm5', fromMe: false, time: '10:34 AM', text: 'It’s mostly a dry cough, and my throat feels a little sore.' },
  { id: 'm6', fromMe: true, time: '10:35 AM', text: 'Have you taken any medication for your cough or fever so far?' },
  { id: 'm7', fromMe: false, time: '10:36 AM', text: 'I’ve only taken some warm water with honey. I haven’t taken any medication yet.' },
];

function formatTime(date) {
  const hours = date.getHours();
  const minutes = `${date.getMinutes()}`.padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const hour12 = `${hours % 12 || 12}`.padStart(2, '0');
  return `${hour12}:${minutes} ${suffix}`;
}

function Message({ message }) {
  if (message.fromMe) {
    return (
      <View style={[styles.messageRow, styles.messageRowOut]}>
        <Text style={styles.time}>{message.time}</Text>
        <View style={[styles.bubble, styles.bubbleOut]}>
          <View style={styles.tailOut}>
            <TailOutgoing />
          </View>
          <Text style={[styles.bubbleText, styles.bubbleTextOut]}>
            {message.text}
          </Text>
        </View>
      </View>
    );
  }
  return (
    <View style={[styles.messageRow, styles.messageRowIn]}>
      <View style={[styles.bubble, styles.bubbleIn]}>
        <View style={styles.tailIn}>
          <TailIncoming />
        </View>
        <Text style={[styles.bubbleText, styles.bubbleTextIn]}>
          {message.text}
        </Text>
      </View>
      <Text style={styles.time}>{message.time}</Text>
    </View>
  );
}

function HeaderAction({ label, onPress, children }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}>
      {children}
    </Pressable>
  );
}

// Figma: "Specific Chat" (410:830) — doctor side
export default function DoctorChat({ navigation, params = {} }) {
  const name = params.name || 'Ayesha Bibi';
  const avatar = params.avatar || DEFAULT_AVATAR;
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);

  const send = () => {
    const text = draft.trim();
    if (!text) {
      Alert.alert('Voice message', 'Voice messages will be available soon.');
      return;
    }
    setMessages(current => [
      ...current,
      { id: `m${Date.now()}`, fromMe: true, time: formatTime(new Date()), text },
    ]);
    setDraft('');
  };

  const comingSoon = feature => () =>
    Alert.alert(feature, `${feature} will be available soon.`);

  return (
    <ScreenContainer
      scroll={false}
      statusBarColor="#FFFFFF"
      gradient={backgroundGradient}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation?.goBack()}>
          <BackWhite width={s(24)} height={s(21)} />
        </BackButton>
        <Image source={avatar} style={styles.avatar} />
        <Text numberOfLines={1} style={styles.name}>
          {name}
        </Text>
        <View style={styles.actions}>
          <HeaderAction label="Video call" onPress={comingSoon('Video call')}>
            <VideoIcon />
          </HeaderAction>
          <HeaderAction label="Voice call" onPress={comingSoon('Voice call')}>
            <PhoneIcon />
          </HeaderAction>
          <HeaderAction label="More options" onPress={comingSoon('More options')}>
            <MoreIcon />
          </HeaderAction>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.flex}
        contentContainerStyle={styles.messages}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
        <View style={styles.dayPill}>
          <Text style={styles.dayText}>Today</Text>
        </View>
        {messages.map(message => (
          <Message key={message.id} message={message} />
        ))}
      </ScrollView>

      <View style={styles.composer}>
        <HeaderAction label="Attach file" onPress={comingSoon('Attachments')}>
          <ClipIcon />
        </HeaderAction>
        <HeaderAction label="Emoji" onPress={comingSoon('Emoji')}>
          <EmojiIcon />
        </HeaderAction>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          placeholder="Message..."
          placeholderTextColor="#FFFFFF"
          returnKeyType="send"
          style={styles.input}
          accessibilityLabel="Message"
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={draft.trim() ? 'Send message' : 'Record voice message'}
          testID="send-message"
          hitSlop={8}
          onPress={send}
          style={({ pressed }) => pressed && styles.pressed}>
          <MicIcon />
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
