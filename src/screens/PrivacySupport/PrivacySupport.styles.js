import fonts from '../../theme/fonts';
import { SETTINGS_BG } from '../../shared/SettingsComponents';
import { createStyles } from '../../theme/scale';

// Offsets are Figma y - 39 (status bar).
export default createStyles({
  header: { height: 102, marginTop: 0, backgroundColor: SETTINGS_BG },
  headerRow: { marginTop: 29, marginLeft: 16 },
  back: { marginRight: 12 },
  title: { fontSize: 20, lineHeight: 30 },
  logo: { top: 17, right: 12 },

  list: { gap: 11, marginLeft: 12, marginRight: 12 },
  card: { minHeight: 81.5, paddingLeft: 14, paddingRight: 12 },
  tallCard: { minHeight: 101 },
  cardTitle: { fontFamily: fonts.poppins.medium, fontSize: 14, lineHeight: 21 },
  cardDescription: {
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  chevron: { marginRight: 8 },

  // Fills whatever height is left above the tab bar (shrinks on short phones).
  illustrationSlot: {
    flex: 1,
    minHeight: 120,
    maxHeight: 260,
    marginTop: 16,
    alignItems: 'center',
  },
  illustration: { flex: 1, aspectRatio: 228 / 260 },
});
