import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// White page fading into light cyan behind the tab bar.
export const screenGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.72, '#FFFFFF'],
    [1, '#A1E7F5'],
  ],
};

const cardBg = '#ECFAFD';
const cyan = '#9FE7F5';

// Figma y offsets (status bar = 39) are converted into margins below.
export default createStyles({
  flex: { flex: 1 },
  content: { paddingBottom: 24 },


  search: {
    height: 47,
    marginTop: 8,
    marginHorizontal: 22,
    paddingLeft: 33,
    paddingRight: 16,
    gap: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: '#C0F5FF',
    boxShadow: 'inset 0px 2px 4px 0px rgba(0,0,0,0.25)',
  },
  searchInput: {
    flex: 1,
    height: 47,
    padding: 0,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
  },

  divider: {
    height: 1,
    marginTop: 17,
    marginHorizontal: 22,
    backgroundColor: '#B2B2B2',
  },
  dividerBottom: { marginTop: 23 },

  filters: {
    marginTop: 13,
    marginHorizontal: 22,
    flexDirection: 'row',
    gap: 7,
  },
  filterChip: {
    flex: 1,
    height: 36,
    gap: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#DAF6FB',
  },
  filterChipActive: { backgroundColor: cyan },
  filterText: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 15,
    lineHeight: 22,
  },

  list: { marginTop: 25, marginLeft: 22, marginRight: 27, gap: 37 },
  empty: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    textAlign: 'center',
  },

  card: {
    paddingTop: 15,
    paddingLeft: 11,
    paddingRight: 14,
    paddingBottom: 11,
    borderWidth: 1,
    borderColor: '#829FAE',
    borderRadius: 12,
    backgroundColor: cardBg,
  },
  cardTop: { flexDirection: 'row' },
  photo: {
    width: 83,
    height: 83,
    borderWidth: 1,
    borderColor: '#BED5DC',
    borderRadius: 12,
  },
  info: { flex: 1, marginLeft: 7, marginTop: 2 },
  name: {
    marginRight: 100,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 17,
    lineHeight: 22,
  },
  degree: {
    marginRight: 100,
    marginTop: 4,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  ratingRow: {
    marginTop: 4,
    gap: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 11,
    lineHeight: 16,
  },
  reviews: { fontFamily: fonts.poppins.regular },
  availableRow: {
    marginTop: 7,
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  availableDot: {
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#44FF00',
  },
  unavailableDot: { backgroundColor: '#FF0000' },
  availableText: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  fee: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 96,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: cyan,
  },
  feeValue: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 13,
    lineHeight: 17,
  },
  feeLabel: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 14,
  },

  tagRow: {
    gap: 12,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    flexShrink: 1,
    height: 23,
    paddingHorizontal: 5,
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: cyan,
  },
  tagText: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 15,
  },
  actions: {
    marginRight: 13,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  buttons: {
    marginTop: 12,
    gap: 12,
    flexDirection: 'row',
  },
  chatButton: {
    flex: 1,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: 18,
    backgroundColor: colors.white,
  },
  chatText: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  bookButton: {
    flex: 1,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: colors.navy,
  },
  bookText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  pressed: { opacity: 0.8 },
});
