import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const doctorLoginGradient = {
  stops: [
    [0.84297, '#FFFFFF'],
    [1, '#9FE7F5'],
  ],
};

// Offsets below are measured from the bottom of the status bar (Figma y - 39).
export default createStyles({
  title: {
    marginTop: 30,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  subtitle: {
    marginTop: 12,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  section: { marginTop: 75, marginLeft: 45, marginRight: 20 },

  phoneLabel: {
    marginTop: 10,
    marginLeft: 47,
    fontFamily: fonts.poppins.medium,
  },
  phoneField: { marginTop: 5, marginLeft: 41, marginRight: 23.6 },
  phoneCode: { left: 13 },
  phoneInput: { left: 188 },

  continueButton: {
    marginTop: 38,
    marginLeft: 47,
    marginRight: 45,
    height: 51,
    borderRadius: 25,
    backgroundColor: colors.yellow,
  },
  continueText: {
    marginLeft: 16,
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 18,
    lineHeight: 27,
  },
  continueIcon: { position: 'absolute', right: 63 },

  divider: { marginTop: 37, marginLeft: 46, marginRight: 40 },

  emailButton: {
    marginTop: 20,
    marginLeft: 31,
    marginRight: 30,
    height: 51,
    borderRadius: 25,
    justifyContent: 'flex-start',
    paddingLeft: 53.8,
    backgroundColor: colors.navy,
  },
  emailIcon: { marginRight: 13 },
  emailText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  emailArrow: { position: 'absolute', right: 71 },

  bottomSpace: { height: 40 },
});
