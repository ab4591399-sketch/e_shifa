import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ScreenContainer } from '../../shared/AuthComponents';
import { MainHeader, PatientTabBar } from '../../shared/AppShell';
import { BottomFade } from '../../shared/CommerceComponents';
import ChevronRight from '../../../public/icons/commerce/chevron_right_yellow.svg';
import styles from './Forum.styles';

// Dummy data: replace with the forum topics API.
// `title` is the heading shown on the topic's questions screen.
const TOPICS = [
  { name: 'Cardiologists', title: 'Cardiologist', count: 23 },
  { name: 'Child Physiologist', title: 'Child Physiologist', count: 13 },
  { name: 'Clinical Hematologists', title: 'Clinical Hematologist', count: 18 },
  { name: 'Dentist', title: 'Dentist', count: 23 },
  { name: 'Dermatologists', title: 'Dermatologist', count: 13 },
  { name: 'Dietician', title: 'Dietician', count: 18 },
  { name: 'Diabetologists', title: 'Diabetologist', count: 18 },
  { name: 'ENT Specialist', title: 'ENT Specialist', count: 13 },
  { name: 'Endocrinologist', title: 'Endocrinologist', count: 18 },
  { name: 'Gastroenterologist', title: 'Gastroenterologist', count: 18 },
  { name: 'General Physician', title: 'General Physician', count: 18 },
  { name: 'Neurologist', title: 'Neurologist', count: 18 },
  { name: 'Psychiatrist', title: 'Psychiatrist', count: 18 },
  { name: 'Psychologist', title: 'Psychologist', count: 18 },
];

// Figma: "Screen 4 Forum"
export default function Forum({ navigation }) {
  return (
    <ScreenContainer scroll={false}>
      <BottomFade height={224} color="#BEF4FE" />
      <MainHeader onMenu={() => navigation.openSidebar()} />

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Topics</Text>
        {TOPICS.map((topic, index) => (
          <Pressable
            key={topic.name}
            testID={index === 0 ? 'forum-topic' : undefined}
            accessibilityRole="button"
            accessibilityLabel={`${topic.name}, ${topic.count} questions asked`}
            onPress={() =>
              navigation.navigate('questionsForum', {
                topic: topic.name,
                title: topic.title,
              })
            }
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <View>
              <Text style={styles.rowTitle}>{topic.name}</Text>
              <Text style={styles.rowCount}>
                Question Asked: {topic.count}
              </Text>
            </View>
            <View style={styles.chevron}>
              <ChevronRight />
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <PatientTabBar navigation={navigation} />
    </ScreenContainer>
  );
}
