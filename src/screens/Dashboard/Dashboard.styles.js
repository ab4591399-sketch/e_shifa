import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: { color: colors.ink, fontSize: 28, fontWeight: '800', marginTop: 35 },
  subtitle: { color: colors.muted, marginTop: 8 },
});
