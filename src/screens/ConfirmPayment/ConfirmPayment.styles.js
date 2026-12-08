import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Screen fill: white fading to the Figma card tint #C6F5FE at the bottom.
export const screenGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.45, '#FFFFFF'],
    [1, '#C6F5FE'],
  ],
};

// Figma units (412 frame); scaled by createStyles.
export default createStyles({
  center: {
    flex: 1,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 32,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.inter.bold,
    fontSize: 28,
    lineHeight: 36,
  },
  body: {
    marginTop: 10,
    maxWidth: 300,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 17,
    lineHeight: 27,
  },
  cta: { marginBottom: 32 },

  // Receipt dialog (exported from Figma as text only; styled to match).
  backdrop: {
    flex: 1,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  dialog: {
    width: '100%',
    maxWidth: 380,
    padding: 22,
    gap: 10,
    borderRadius: 16,
    backgroundColor: colors.white,
    boxShadow: '0px 10px 30px 0px rgba(5,63,92,0.25)',
  },
  dialogTitle: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },
  details: { gap: 2 },
  dialogText: {
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 15,
    lineHeight: 24,
  },
  dialogButton: { marginTop: 8 },
});
