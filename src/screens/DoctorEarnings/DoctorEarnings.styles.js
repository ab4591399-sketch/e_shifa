import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Figma y values below are relative to the bottom of the 39px status bar.
export default createStyles({
  // Fixed top band (status bar + DoctorPageHeader).
  headerBand: { backgroundColor: '#F3FCFD', zIndex: 1 },
  scroll: { flex: 1 },
  content: { paddingBottom: 32 },

  // Cards x31 y119, 362x100, 20 apart.
  stats: { gap: 20, marginTop: 32, marginHorizontal: 24 },
  card: {
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#D5F5FB',
  },
  iconCircle: {
    width: 58,
    height: 58,
    marginLeft: 9,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  cardCopy: { flex: 1, alignSelf: 'flex-start', marginLeft: 11, paddingTop: 22 },
  label: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  value: {
    marginTop: 10,
    color: colors.navy,
    fontFamily: fonts.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },

  // Wallet illustration 221x164 at x95 y518.
  illustration: {
    width: 221,
    height: 164,
    marginTop: 48,
    alignSelf: 'center',
  },
  footerTitle: {
    marginTop: 11,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 24,
  },
  footerText: {
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
  },
});
