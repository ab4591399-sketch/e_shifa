import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const DARK_BG = '#16304E';

// Offsets are Figma y - 39 (status bar).
export default createStyles({
  // Fixed top bar (stays put while the body scrolls).
  topBar: { height: 56, justifyContent: 'center', backgroundColor: DARK_BG },
  back: { alignSelf: 'flex-start', marginLeft: 18, padding: 4 },
  name: {
    marginTop: 187,
    textAlign: 'center',
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 24,
    lineHeight: 36,
  },
  meta: {
    marginTop: -4,
    textAlign: 'center',
    color: colors.grey,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  logo: { alignSelf: 'center', marginTop: -4 },
  copyright: { marginTop: 2 },
});
