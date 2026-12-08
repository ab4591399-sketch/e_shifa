import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Figma: 425x691 r30 card at x-13 y250, linear 180deg.
export const backdropGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.1827, '#A4D0DF'],
    [0.6346, colors.skyBlue],
    [1, '#D2E8EF'],
  ],
};

const cardText = {
  fontFamily: fonts.poppins.semiBold,
  fontSize: 20,
  lineHeight: 26,
};

// Vertical offsets are Figma y minus the 39pt status bar.
export default createStyles({
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  content: { paddingBottom: 28 },

  backdrop: {
    position: 'absolute',
    top: 211,
    left: -13,
    right: -13,
    bottom: -24,
  },

  greetingRow: {
    marginTop: 50,
    paddingLeft: 28,
    paddingRight: 17,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  greeting: { flexShrink: 1, gap: 4 },
  hello: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 20,
    lineHeight: 24,
  },
  subtitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
  },

  search: {
    height: 54,
    marginTop: 15,
    marginLeft: 12,
    marginRight: 22,
    paddingLeft: 31,
    paddingRight: 16,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 40,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 4px 0px rgba(5,63,92,0.25)',
  },
  searchText: {
    flex: 1,
    padding: 0,
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
  },

  cardRow: {
    marginTop: 28,
    paddingLeft: 12,
    paddingRight: 11.4,
    gap: 7.4,
    flexDirection: 'row',
  },
  card: {
    flex: 1,
    height: 238,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(5,63,92,0.2)',
    overflow: 'hidden',
  },
  cardConsult: { backgroundColor: '#D6F8FF' },
  cardSpecialist: { backgroundColor: '#E7F9FF' },
  photoFemale: { width: 90, height: 94, marginTop: 21, marginLeft: 27 },
  photoMale: { width: 90, height: 101, marginTop: 16, marginLeft: 27 },
  cardCopyConsult: { marginTop: 9, paddingLeft: 20 },
  cardCopySpecialist: { marginTop: 7, paddingLeft: 29 },
  cardTitle: { ...cardText, color: colors.navy },
  cardCta: {
    marginTop: 12,
    color: colors.yellow,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },

  orderCard: {
    height: 112,
    marginTop: 22,
    marginLeft: 12,
    marginRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: colors.navy,
  },
  cart: { width: 74, height: 76, marginLeft: 44 },
  orderCopy: { marginLeft: 31, gap: 4 },
  orderTitle: { ...cardText, color: colors.lightBlue },
  orderCta: {
    color: colors.yellow,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },

  communityCard: {
    minHeight: 124,
    marginTop: 13,
    marginLeft: 12,
    marginRight: 11,
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 20,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  communityHeader: {
    marginLeft: 1,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  communityIcon: {
    width: 37,
    height: 33,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(66,158,189,0.7)',
  },
  communityLabel: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.48,
  },
  askTitle: {
    marginTop: 10,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 20,
    lineHeight: 26,
  },
  askText: {
    marginTop: 3,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  askArrow: {
    position: 'absolute',
    top: 45,
    right: 31,
    width: 33,
    height: 32,
    borderRadius: 16.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.skyBlue,
  },
});
