import React, { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import BackArrowWhite from '../../../public/icons/settings2/back_arrow_white.svg';
import StarFull from '../../../public/icons/settings2/star_full.svg';
import StarHalf from '../../../public/icons/settings2/star_half.svg';
import StarEmpty from '../../../public/icons/settings2/star_empty.svg';
import { s } from '../../theme/scale';
import styles, { DARK_BG } from './RateApp.styles';

const STARS = [1, 2, 3, 4, 5];

function Star({ fill }) {
  if (fill >= 1) return <StarFull />;
  if (fill > 0) return <StarHalf />;
  return <StarEmpty />;
}

// Figma: "Rate the App" (310:341)
export default function RateApp({ navigation }) {
  // The design shows 4.5 stars pre-filled; tapping a star sets a whole rating.
  const [rating, setRating] = useState(4.5);

  const submit = () => {
    Alert.alert(
      'Thank you!',
      `You rated eShifa ${rating} out of 5. Your feedback helps us improve.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }],
    );
  };

  return (
    <ScreenContainer
      backgroundColor={DARK_BG}
      headerStyle={styles.topBar}
      header={
        <BackButton onPress={() => navigation.goBack()} style={styles.back}>
          <BackArrowWhite width={s(22)} height={s(22)} />
        </BackButton>
      }>

      <EShifaLogo variant="white" width={s(266)} height={s(241)} style={styles.logo} />

      <View style={styles.stars}>
        {STARS.map(value => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityLabel={`${value} star${value > 1 ? 's' : ''}`}
            accessibilityState={{ selected: rating >= value }}
            hitSlop={5}
            onPress={() => setRating(value)}>
            <Star fill={rating - (value - 1)} />
          </Pressable>
        ))}
      </View>

      <PillButton
        title="Submit Rating"
        variant="light"
        testID="rate-app-submit"
        onPress={submit}
        style={styles.cta}
      />
    </ScreenContainer>
  );
}
