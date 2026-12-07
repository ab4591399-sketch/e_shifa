import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';

export default StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24, paddingTop: 12 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 20 },
  iconWrap: {
    width: 142,
    height: 142,
    borderRadius: 38,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  icon: { width: 104, height: 104 },
  eyebrow: { color: colors.accentText, fontSize: 10, letterSpacing: 1.5, fontWeight: '700', marginBottom: 9 },
  title: { color: colors.ink, fontSize: 30, lineHeight: 38, fontWeight: '800', textAlign: 'center' },
  description: { color: '#48636A', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 10, maxWidth: 310 },
  bottom: { paddingBottom: 5 },
  footer: { color: '#57757D', textAlign: 'center', fontSize: 11, paddingTop: 13, paddingBottom: 5 },
});
