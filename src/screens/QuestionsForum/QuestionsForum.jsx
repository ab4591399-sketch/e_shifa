import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton, ScreenContainer } from '../../shared/AuthComponents';
import { BackBlack } from '../../shared/icons';
import AvatarUser from '../../../public/icons/commerce/avatar_user.svg';
import Kebab from '../../../public/icons/commerce/kebab_navy.svg';
import PlusWhite from '../../../public/icons/commerce/plus_white.svg';
import { s } from '../../theme/scale';
import styles from './QuestionsForum.styles';

// Dummy data: replace with the forum questions API (filtered by topic).
const QUESTIONS = [
  {
    id: 'q1',
    author: 'Hina Fatima',
    answers: 0,
    text: 'I often feel chest pain, especially while walking or climbing stairs. What could be the reason?',
  },
  {
    id: 'q2',
    author: 'Ayesha Bibi',
    answers: 0,
    text: 'My heart rate becomes irregular sometimes. What tests are usually recommended?',
  },
];

function Question({ question }) {
  return (
    <View>
      <View style={styles.authorRow}>
        <View style={styles.author}>
          <AvatarUser />
          <Text style={styles.authorName}>{question.author}</Text>
        </View>
        <View style={styles.answers}>
          <Text style={styles.answersLabel}>Answers</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{question.answers}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.question}>{question.text}</Text>
    </View>
  );
}

// Figma: "Questions Forum"
export default function QuestionsForum({ navigation, params = {} }) {
  const insets = useSafeAreaInsets();
  const title = params.title || params.topic || 'Cardiologist';
  const [newestFirst, setNewestFirst] = useState(true);
  const questions = useMemo(
    () => (newestFirst ? QUESTIONS : [...QUESTIONS].reverse()),
    [newestFirst],
  );

  const openMenu = () =>
    Alert.alert(title, 'Sort questions', [
      { text: 'Newest first', onPress: () => setNewestFirst(true) },
      { text: 'Oldest first', onPress: () => setNewestFirst(false) },
      { text: 'Cancel', style: 'cancel' },
    ]);

  const askQuestion = () =>
    Alert.alert(
      'Ask a question',
      `Posting questions to ${title} will be available soon.`,
    );

  return (
    <ScreenContainer scroll={false}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} style={styles.side}>
          <BackBlack />
        </BackButton>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="More options"
          hitSlop={12}
          onPress={openMenu}
          style={[styles.side, styles.sideRight]}>
          <Kebab />
        </Pressable>
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}>
        {questions.map(question => (
          <Question key={question.id} question={question} />
        ))}
      </ScrollView>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ask a question"
        testID="ask-question"
        onPress={askQuestion}
        style={({ pressed }) => [
          styles.fab,
          { bottom: insets.bottom + s(24) },
          pressed && styles.pressed,
        ]}>
        <PlusWhite />
      </Pressable>
    </ScreenContainer>
  );
}
