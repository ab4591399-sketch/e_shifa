import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const loginEmailGradient = {
  stops: [
    [0.7879, '#FFFFFF'],
    [0.9123, '#C7F1F9'],
    [1, '#9FE7F5'],
  ],
};

// Offsets below are measured from the bottom of the status bar (Figma y - 39).
export default createStyles({
  title: {
    marginTop: 19,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  subtitle: {
    marginTop: 11,
    textAlign: 'center',
    color: colors.navy80,
    fontFamily: fonts.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  section: { marginTop: 72, marginLeft: 50, marginRight: 40 },
  sectionTitle: { marginLeft: 3 },
  sectionDescription: { marginTop: 2, marginLeft: 2 },

  emailLabel: { marginTop: 10, marginLeft: 50 },
  emailField: { marginTop: 11, marginLeft: 47, marginRight: 45 },

  passwordLabel: { marginTop: 11, marginLeft: 50 },
  passwordField: { marginTop: -2, marginLeft: 50, marginRight: 45 },

  continueButton: {
    marginTop: 45.5,
    marginLeft: 47,
    marginRight: 45,
    height: 51,
    borderRadius: 25,
    backgroundColor: colors.yellow,
  },
  buttonText: {
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 18,
    lineHeight: 27,
  },
  continueIcon: { position: 'absolute', right: 47 },

  divider: { marginTop: 34, marginLeft: 43, marginRight: 43 },

  phoneButton: {
    marginTop: 25,
    marginLeft: 45,
    marginRight: 47,
    height: 51,
    borderRadius: 25,
    backgroundColor: colors.navy,
  },
  phoneText: { fontSize: 16, lineHeight: 24 },
  phoneIcon: { position: 'absolute', right: 28 },

  bottomSpace: { height: 40 },
});
