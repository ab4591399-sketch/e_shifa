import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets from the PNG export (Figma y - 39).
export default createStyles({
  pressed: { opacity: 0.7 },

  // y 40-165 #E8F9FB with a darker inner band (y 54-129 #DFF7F9).
  header: { height: 125, marginTop: 1 },
  headerBand: {
    position: 'absolute',
    top: 14,
    left: 0,
    right: 0,
    height: 76,
    backgroundColor: '#DFF7F9',
  },
  headerRow: { height: 33, marginTop: 35, marginLeft: 16 },
  back: { width: 16, height: 33, marginRight: 13 },
  title: { fontSize: 22, lineHeight: 33 },
  logo: { top: 19, right: 10 },

  row: {
    height: 81,
    paddingTop: 16,
    paddingLeft: 28,
    paddingRight: 38,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  rowDivider: {
    height: 82,
    marginHorizontal: 14,
    paddingLeft: 14,
    paddingRight: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.skyBlue,
  },
  tile: {
    width: 32,
    height: 32,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.skyBlue,
  },
  copy: { flex: 1, marginLeft: 13, marginTop: -2 },
  rowTitle: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  rowText: {
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  chevron: { height: 32, justifyContent: 'center' },

  // Illustration fills the space above the tab bar (design size 151x356).
  illustrationBox: {
    flex: 1,
    minHeight: 170,
    maxHeight: 356,
    marginTop: 24,
    marginBottom: 8,
    alignItems: 'center',
  },
  illustration: { flex: 1, width: 151, maxHeight: 356 },
});
