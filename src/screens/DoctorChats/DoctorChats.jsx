import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { DoctorTabBar } from '../../shared/AppShell';
import BackWhite from '../../../public/icons/doctor2/back_white.svg';
import ChevronRight from '../../../public/icons/doctor2/chevron_right_white.svg';
import { s } from '../../theme/scale';
import styles, { backgroundGradient } from './DoctorChats.styles';

const avatars = {
  jack: require('../../../public/images/doctor2/chat_jack.png'),
  ramzan: require('../../../public/images/doctor2/chat_ramzan.png'),
  ubaid: require('../../../public/images/doctor2/chat_ubaid.png'),
  hina: require('../../../public/images/doctor2/chat_hina.png'),
};

// Dummy data (replace with the chats API). Avatars as in the design.
const CHATS = [
  { id: 'c1', name: 'Jack Henry', avatar: avatars.jack },
  { id: 'c2', name: 'Muhammad Ramzan', avatar: avatars.ramzan },
  { id: 'c3', name: 'Ayesha Bibi', avatar: avatars.jack },
  { id: 'c4', name: 'Ubaid Ullah', avatar: avatars.ubaid },
  { id: 'c5', name: 'Hina Fatima', avatar: avatars.hina },
  { id: 'c6', name: 'Jack Henry', avatar: avatars.jack },
  { id: 'c7', name: 'Warner Smith', avatar: avatars.jack },
  { id: 'c8', name: 'Hina Fatima', avatar: avatars.jack },
  { id: 'c9', name: 'Arooj Zulfiqar', avatar: avatars.jack },
];

// Figma: "Chats" (415:1302) — doctor variant
export default function DoctorChats({ navigation }) {
  return (
    <ScreenContainer
      scroll={false}
      statusBarColor="#FFFFFF"
      gradient={backgroundGradient}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation?.goBack()}>
          <BackWhite width={s(24)} height={s(21)} />
        </BackButton>
        <EShifaLogo width={s(56)} height={s(50)} />
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {CHATS.map((chat, index) => (
          <Pressable
            key={chat.id}
            accessibilityRole="button"
            accessibilityLabel={`Open chat with ${chat.name}`}
            testID={index === 0 ? 'open-chat' : undefined}
            onPress={() =>
              navigation?.navigate('doctorChat', {
                chatId: chat.id,
                name: chat.name,
                avatar: chat.avatar,
              })
            }
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <Image source={chat.avatar} style={styles.avatar} />
            <Text numberOfLines={1} style={styles.name}>
              {chat.name}
            </Text>
            <View style={styles.chevron}>
              <ChevronRight />
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <DoctorTabBar active="chat" navigation={navigation} />
    </ScreenContainer>
  );
}
