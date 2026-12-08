import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Figma y values below are relative to the bottom of the 39px status bar.
export default createStyles({
  // Fixed top band (status bar + DoctorPageHeader).
  headerBand: { backgroundColor: '#F3FCFD', zIndex: 1 },
  scroll: { flex: 1 },
  content: { paddingBottom: 32 },
  pressed: { opacity: 0.8 },

  // Profile card: full width with 24 side margins.
  card: {
    marginTop: 28,
    marginHorizontal: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 8px 0px rgba(0,0,0,0.15)',
  },
  photo: { width: 96, height: 96, borderRadius: 48 },
  cardCopy: { flex: 1, marginLeft: 16 },
  name: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },
  email: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  tagline: {
    marginTop: 4,
    color: colors.slateMuted,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  editButton: {
    alignSelf: 'flex-start',
    height: 32,
    marginTop: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors.yellow,
    backgroundColor: colors.white,
  },
  editText: {
    color: colors.yellow,
    fontFamily: fonts.poppins.medium,
    fontSize: 13,
    lineHeight: 18,
  },

  sectionHeading: {
    marginTop: 28,
    marginHorizontal: 24,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 15,
    lineHeight: 24,
  },
  section: { marginTop: 8, marginHorizontal: 24 },
  sectionSpaced: { marginTop: 16 },
  sectionTitle: {
    marginBottom: 4,
    color: colors.navy,
    fontFamily: fonts.poppins.medium,
    fontSize: 13,
    lineHeight: 20,
  },
  row: {
    color: colors.skyBlue,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 24,
  },
  divider: {
    height: 1,
    marginTop: 20,
    marginHorizontal: 24,
    backgroundColor: colors.navy,
  },

  cta: { marginTop: 40 },
});
