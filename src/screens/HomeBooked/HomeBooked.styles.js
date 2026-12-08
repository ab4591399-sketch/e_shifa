import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Darker band behind the header fading into the navy page.
export const topShade = {
  stops: [
    [0, '#032434'],
    [1, colors.navy],
  ],
};

// Card fill: light cyan at the top fading into the page navy.
export const cardGradient = {
  stops: [
    [0, '#9EE6F4'],
    [1, colors.navy],
  ],
};

// Offsets are Figma y minus the 39pt status bar.
export default createStyles({
  topShade: { position: 'absolute', top: 0, left: 0, right: 0, height: 61 },

  // Hamburger 22x12 at x18 y73; white logo at x344 y51.
  headerBar: { backgroundColor: 'transparent' },
  header: { height: 47, marginTop: 12, paddingLeft: 18, paddingRight: 16 },
  menu: { marginTop: 22 },

  stage: { marginTop: 164 },
  // 160pt yellow circle at x131 y262, overlapping the card top by 61pt.
  badge: {
    zIndex: 1,
    width: 160,
    height: 160,
    marginLeft: 131,
    paddingBottom: 6,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
  },
  card: {
    height: 295,
    marginTop: -61,
    marginLeft: 22,
    marginRight: 21,
    paddingTop: 100,
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
  },
  title: {
    color: colors.white,
    fontFamily: fonts.inter.bold,
    fontSize: 30,
    lineHeight: 36,
  },
  message: {
    marginTop: 6,
    color: colors.white,
    fontFamily: fonts.inter.regular,
    fontSize: 18,
    lineHeight: 37,
    textAlign: 'center',
  },

  // Outlined 356x52 button at x30, 48pt above the frame bottom.
  cta: {
    height: 52,
    marginTop: 'auto',
    marginLeft: 30,
    marginRight: 26,
    marginBottom: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#AAAAAA',
  },
  ctaText: {
    color: colors.white,
    fontFamily: fonts.inter.bold,
    fontSize: 22,
    lineHeight: 28,
  },
});
