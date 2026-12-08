import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Bottom fade of the white sheet (Figma y922 -> y1107).
export const fadeGradient = {
  stops: [
    [0, '#FFFFFF'],
    [1, '#7CBFD0'],
  ],
};

const SHEET_RADIUS = 20;

// Offsets are measured from the bottom of the 39px Figma status bar.
export default createStyles({
  // Fixed navy top bar; the big title below scrolls with the content.
  headerBar: { backgroundColor: colors.navy },
  hero: {
    paddingTop: 0,
    paddingBottom: 21 + SHEET_RADIUS,
    backgroundColor: colors.navy,
  },
  heroTop: {
    height: 60,
    paddingLeft: 20,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: { width: 24, height: 24, justifyContent: 'center' },
  title: {
    marginTop: 6,
    marginLeft: 27,
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  subtitle: {
    marginTop: 11,
    marginLeft: 27,
    color: colors.white,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
  },

  sheet: {
    marginTop: -SHEET_RADIUS,
    paddingTop: 33,
    paddingBottom: 66,
    borderTopLeftRadius: SHEET_RADIUS,
    borderTopRightRadius: SHEET_RADIUS,
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 185 },

  section: { flexDirection: 'row', gap: 15, paddingLeft: 23, paddingRight: 20 },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navy,
  },
  sectionCopy: { flex: 1, marginTop: 13 },
  sectionTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  sectionBody: {
    marginTop: 2,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 24,
  },
  bullets: { marginTop: 2 },
  bulletRow: { flexDirection: 'row' },
  bulletDot: {
    width: 9,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 26,
  },
  divider: {
    height: 2,
    marginTop: 27,
    marginBottom: 25,
    marginLeft: 25,
    width: 348,
    backgroundColor: '#D8D8D8',
  },

  cta: { marginTop: 46 },
});
