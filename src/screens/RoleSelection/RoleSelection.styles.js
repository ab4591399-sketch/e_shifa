import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';

export default StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24 },
  header: { height: 66, flexDirection: 'row', alignItems: 'center', gap: 14 },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: { color: colors.ink, fontSize: 30, lineHeight: 33, marginTop: -4 },
  intro: { paddingTop: 28, paddingBottom: 23 },
  eyebrow: {
    color: colors.accentText,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '700',
    marginBottom: 9,
  },
  title: { color: colors.ink, fontSize: 27, lineHeight: 33, fontWeight: '800' },
  description: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 8 },
  cards: { gap: 14 },
  card: {
    minHeight: 186,
    backgroundColor: colors.white,
    borderRadius: 23,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(128,193,207,0.25)',
  },
  pressed: { transform: [{ scale: 0.985 }] },
  imageWrap: {
    height: 120,
    backgroundColor: colors.backgroundSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: 145, height: 120 },
  cardCopy: { paddingHorizontal: 16, paddingVertical: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  roleTitle: { color: colors.ink, fontWeight: '700', fontSize: 15 },
  arrow: { color: colors.blue, fontSize: 20 },
  roleDescription: { color: colors.muted, fontSize: 11, marginTop: 3 },
  footer: { color: '#57757D', textAlign: 'center', fontSize: 11, marginTop: 'auto', paddingVertical: 17 },
});
