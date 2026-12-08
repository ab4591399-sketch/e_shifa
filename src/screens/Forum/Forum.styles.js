import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets are measured from the bottom of the 39px Figma status bar.
// Rows repeat every 70pt (title y154, count y177, chevron y158 in Figma).
export default createStyles({
  list: { flex: 1 },
  listContent: { paddingBottom: 24 },
  title: {
    marginTop: 1,
    marginBottom: 19,
    marginLeft: 40,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },
  row: {
    height: 70,
    paddingLeft: 38,
    paddingRight: 41,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pressed: { opacity: 0.7 },
  rowTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.medium,
    fontSize: 12,
    lineHeight: 18,
  },
  rowCount: {
    marginTop: 5,
    color: colors.skyBlue,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  chevron: { marginTop: 9 },
});
