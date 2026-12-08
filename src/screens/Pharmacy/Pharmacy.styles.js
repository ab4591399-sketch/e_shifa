import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Header tint #70B8CF fading to #E4F8FC (Figma y39 -> y140), then to white.
export const screenGradient = {
  stops: [
    [0, '#70B8CF'],
    [0.0425, '#70B8CF'],
    [0.153, '#E4F8FC'],
    [1, '#FFFFFF'],
  ],
};

// Offsets are measured from the bottom of the 39px Figma status bar.
export default createStyles({
  // Fixed top bar (rendered by ScreenContainer above the scroll body).
  header: {
    height: 60,
    marginTop: 8,
    paddingLeft: 24,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 24, height: 24, justifyContent: 'center' },
  headerTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 27,
  },

  title: {
    marginTop: 21,
    marginLeft: 24,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 19.5,
    lineHeight: 30,
  },
  description: {
    marginTop: 9,
    marginLeft: 24,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 22,
  },

  search: {
    height: 57,
    marginTop: 23,
    marginHorizontal: 24,
    paddingLeft: 29,
    paddingRight: 16,
    gap: 13,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.lightBlue,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  searchInput: {
    flex: 1,
    padding: 0,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
  },

  sectionRow: {
    marginTop: 21,
    marginHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 11.5,
    lineHeight: 18,
  },
  viewAll: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11.5,
    lineHeight: 18,
  },

  card: {
    marginTop: 12,
    marginHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 26,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderColor: '#C7E2EC',
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  cardTop: { flexDirection: 'row', gap: 18, paddingLeft: 7 },
  logoBox: {
    width: 63,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E3F8FC',
    borderRadius: 8,
    overflow: 'hidden',
  },
  logo: { width: 61, height: 58 },
  name: {
    marginTop: -5,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 17,
    lineHeight: 24,
  },
  subtitle: {
    marginTop: 2,
    color: 'rgba(5,63,92,0.5)',
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  type: {
    marginTop: 6,
    color: colors.skyBlue,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  // Visit (primary) and Call (secondary) span the card's inner width.
  visitButton: { marginTop: 20 },
  callButton: { marginTop: 12 },
  orderButton: { marginTop: 40 },

  safeCard: {
    marginTop: 24,
    marginHorizontal: 24,
    marginBottom: 32,
    paddingTop: 19,
    paddingBottom: 19,
    paddingLeft: 26,
    paddingRight: 16,
    borderWidth: 1,
    borderColor: colors.lightBlue,
    borderRadius: 12,
    backgroundColor: '#E0F7FC',
  },
  safeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  safeTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },
  safeText: {
    marginTop: 8,
    marginLeft: 2,
    color: '#1C1F1F',
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 22,
  },
});
