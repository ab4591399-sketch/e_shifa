import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { BackButton, ScreenContainer } from '../../shared/AuthComponents';
import { PatientTabBar } from '../../shared/AppShell';
import BackWhite from '../../../public/icons/booking/back_white.svg';
import ChevronRightWhite from '../../../public/icons/booking/chevron_right_white.svg';
import styles, { screenGradient } from './Chats.styles';

const JACK = require('../../../public/images/booking/avatar_jack_henry.png');

// Dummy conversations as shown in the design (replace with API data later).
// Avatars are 1x crops from the design export.
export const CHATS = [
  { id: '1', name: 'Jack Henry', avatar: JACK },
  {
    id: '2',
    name: 'Muhammad Ramzan',
    avatar: require('../../../public/images/booking/avatar_muhammad_ramzan.png'),
  },
  { id: '3', name: 'Ayesha Bibi', avatar: JACK },
  {
    id: '4',
    name: 'Ubaid Ullah',
    avatar: require('../../../public/images/booking/avatar_ubaid_ullah.png'),
  },
  {
    id: '5',
    name: 'Hina Fatima',
    avatar: require('../../../public/images/booking/avatar_hina_fatima.png'),
  },
  { id: '6', name: 'Jack Henry', avatar: JACK },
  { id: '7', name: 'Warner Smith', avatar: JACK },
  { id: '8', name: 'Hina Fatima', avatar: JACK },
  { id: '9', name: 'Arooj Zulfiqar', avatar: JACK },
];

// Figma: "Chats" (patient variant, Chats-1.png)
export default function Chats({ navigation }) {
  return (
    <ScreenContainer scroll={false} gradient={screenGradient}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} style={styles.back}>
          <BackWhite />
        </BackButton>
        <Text style={styles.headerTitle}>Chats</Text>
      </View>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {CHATS.map(chat => (
            <Pressable
              key={chat.id}
              accessibilityRole="button"
              accessibilityLabel={`Open chat with ${chat.name}`}
              testID={`chat-row-${chat.id}`}
              onPress={() =>
                navigation.navigate('chat', {
                  id: chat.id,
                  name: chat.name,
                  avatar: chat.avatar,
                })
              }
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <Image source={chat.avatar} style={styles.avatar} />
              <Text numberOfLines={1} style={styles.name}>
                {chat.name}
              </Text>
              <View style={styles.chevron}>
                <ChevronRightWhite />
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      <PatientTabBar active="consult" navigation={navigation} />
    </ScreenContainer>
  );
}
