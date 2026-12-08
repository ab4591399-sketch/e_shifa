import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const welcomeGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.19231, '#BCE4ED'],
    [0.46635, '#80C1CF'],
    [0.74519, '#BAE1E9'],
    [0.99519, '#FFFFFF'],
  ],
};

// Image fill crop of "eShifa logo (6) 1" in Figma.
export const heroCrop = {
  width: '167.25%',
  height: '112.65%',
  left: '-23.36%',
  top: '-5%',
};

export default createStyles({
  copy: { marginTop: 36, marginHorizontal: 28 },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.extraBold,
    fontSize: 32,
    lineHeight: 42,
  },
  description: {
    marginTop: 10,
    marginRight: 40,
    color: colors.welcomeText,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 22,
  },
  heroArea: {
    flex: 1,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  hero: { height: '100%', maxWidth: '100%', aspectRatio: 382 / 567 },
  actions: {
    marginTop: 16,
    marginBottom: 20,
    gap: 12,
  },
  primary: {
    height: 56,
    borderRadius: 16,
    gap: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.navy,
    boxShadow:
      '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)',
  },
  primaryText: {
    color: colors.white,
    fontFamily: fonts.inter.bold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.14,
  },
  secondary: {
    height: 48,
    borderRadius: 16,
    gap: 6,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.05)',
  },
  secondaryText: {
    color: colors.deepInk,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.14,
  },
});
