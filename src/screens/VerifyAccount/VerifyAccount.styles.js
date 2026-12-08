import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const otpGradient = {
  stops: [
    [0.35096, '#FFFFFF'],
    [1, '#ADE6FA'],
  ],
};

// Image fill crop of "Untitled design (5) 1" in Figma.
export const illustrationCrop = {
  width: '350%',
  height: '185.84%',
  left: '-161.82%',
  top: '-38.05%',
};

// Offsets below are measured from the bottom of the status bar (Figma y - 39).
export default createStyles({
  // Fixed bar: 56 tall, arrow at Figma (24, 23).
  backRow: { height: 56, justifyContent: 'center', paddingLeft: 24.2 },
  back: { width: 44, height: 44, justifyContent: 'center' },
  illustration: {
    alignSelf: 'center',
    width: 143,
    height: 147,
    marginTop: 72,
    marginLeft: 3,
  },
  title: {
    marginTop: 53,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  description: {
    marginTop: 7,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
  },
  codeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 28,
    marginLeft: 48,
    marginRight: 44,
  },
  codeBox: {
    flex: 1,
    height: 46,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    backgroundColor: colors.inputFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeDigit: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 26,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  hint: {
    marginTop: 21,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 22,
  },
  button: {
    marginTop: 44,
    marginLeft: 44,
    marginRight: 48,
    height: 51,
    borderRadius: 25,
    backgroundColor: colors.navy,
  },
  buttonText: {
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 18,
    lineHeight: 27,
  },
  buttonIcon: { position: 'absolute', right: 55 },
  noCode: {
    marginTop: 27,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 22,
  },
  resend: {
    marginTop: 9,
    marginBottom: 40,
    textAlign: 'center',
    color: colors.resend,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 22,
  },
  resendAction: { fontFamily: fonts.poppins.bold },
});
