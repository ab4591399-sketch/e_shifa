import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Keys 88x88 #E5E5E5, columns at x37/159/281 (34 apart), rows 25 apart from y270.
export default createStyles({
  headerBar: { backgroundColor: colors.white },
  topBar: {
    height: 56,
    paddingRight: 21,
    gap: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  more: { paddingHorizontal: 2 },

  number: {
    marginTop: 111,
    marginHorizontal: 24,
    color: '#454444',
    fontFamily: fonts.inter.regular,
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: 1,
    textAlign: 'center',
  },

  keypad: {
    width: 88 * 3 + 34 * 2,
    marginTop: 30,
    alignSelf: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 34,
    rowGap: 25,
  },
  key: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5E5E5',
  },
  keyPressed: { backgroundColor: '#CFCFCF' },
  digit: {
    color: colors.black,
    fontFamily: fonts.inter.regular,
    fontSize: 40,
    lineHeight: 44,
  },
  letters: {
    marginTop: -2,
    color: colors.black,
    fontFamily: fonts.inter.semiBold,
    fontSize: 11,
    lineHeight: 13,
    letterSpacing: 1,
  },

  call: {
    width: 88,
    height: 88,
    marginTop: 25,
    marginBottom: 40,
    alignSelf: 'center',
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#66C05A',
  },
  callPressed: { backgroundColor: '#57AC4C' },
});
