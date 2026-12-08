import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Top -> bottom: white until 26.4%, then #C4F5FF.
export const screenGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.264, '#FFFFFF'],
    [1, '#C4F5FF'],
  ],
};

// Figma y values below are relative to the bottom of the 39px status bar.
export default createStyles({
  scroll: { flex: 1 },
  content: { paddingBottom: 24 },
  pressed: { opacity: 0.85 },

  // Name block at x44 y156.
  intro: { marginTop: 28, marginLeft: 44, marginRight: 24 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: {
    color: colors.navy,
    fontFamily: fonts.jakarta.bold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  subtitle: {
    color: colors.skyBlue,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },

  // Search bar x28 y222, 344x48.
  search: {
    width: 344,
    height: 48,
    marginTop: 22,
    marginLeft: 28,
    paddingLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 9999,
    backgroundColor: colors.white,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.3)',
  },
  searchText: {
    flex: 1,
    marginLeft: 8.5,
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },

  // Cards x26 / x207.5, y302, 165.5x217.
  cardRow: { flexDirection: 'row', gap: 16, marginTop: 32, marginLeft: 26 },
  card: {
    width: 165.5,
    height: 217,
    paddingTop: 15,
    paddingHorizontal: 15,
    paddingBottom: 16.5,
    borderRadius: 20,
    borderWidth: 1,
    boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.05)',
  },
  cardPrimary: {
    backgroundColor: 'rgba(214,248,255,0.59)',
    borderColor: 'rgba(5,63,92,0.2)',
  },
  cardSecondary: {
    backgroundColor: 'rgba(231,249,255,0.4)',
    borderColor: colors.lightBlue,
  },
  photo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    borderRadius: 40,
  },
  cardTitle: {
    marginTop: 7,
    color: colors.navy,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 18,
    lineHeight: 22.5,
  },
  cardSubtitle: {
    color: '#356382',
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  ctaRow: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ctaText: {
    color: colors.yellow,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },

  // Chat card x33 y549, 329x119.
  chatCard: {
    width: 329,
    minHeight: 119,
    marginTop: 30,
    paddingBottom: 20,
    marginLeft: 33,
    flexDirection: 'row',
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.38)',
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  chatIcon: { marginTop: 32, marginLeft: 20 },
  chatCopy: { flex: 1, marginLeft: 23, paddingTop: 26, paddingRight: 16 },
  chatTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  chatBody: {
    maxWidth: 190,
    marginTop: 13,
    marginLeft: 2,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
});
