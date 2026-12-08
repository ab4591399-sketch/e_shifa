import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Figma fill: black -> #196EF7 at 50% of the 917px frame (~420px below the status bar).
export const headerGradient = {
  stops: [
    [0, '#000000'],
    [1, '#196EF7'],
  ],
};

// Sheet offsets are measured from the top of the white sheet (Figma y - 260).
export default createStyles({
  header: { height: 190 },
  headerGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 420 },
  logo: { alignSelf: 'center', marginTop: 8 },

  sheet: {
    flexGrow: 1,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  handle: { position: 'absolute', top: 14, left: 0, right: 0 },

  body: {
    flexGrow: 1,
    minHeight: 380,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  checkRing: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(247,173,25,0.12)',
  },
  title: {
    marginTop: 28,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 34,
  },
  message: {
    marginTop: 8,
    textAlign: 'center',
    color: colors.grey,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 22,
  },

  button: {},
  buttonText: {},
  buttonIcon: {},
});
