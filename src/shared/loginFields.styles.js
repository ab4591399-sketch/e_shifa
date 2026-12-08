import { StyleSheet } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

export default createStyles({
  // Header (back arrow + logo)
  headerPatient: { height: 82 },
  headerDoctor: { height: 66 },
  backPatient: { position: 'absolute', left: 33, top: 34 },
  backDoctor: { position: 'absolute', left: 16, top: 22 },
  logoPatient: { position: 'absolute', right: 21.5, top: 21.3 },
  logoDoctor: { position: 'absolute', right: 12, top: 14.3 },

  // Section intro
  sectionRow: { flexDirection: 'row', alignItems: 'flex-start' },
  sectionCircle: {
    width: 49,
    height: 49,
    borderRadius: 24.5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.navy,
  },
  sectionCopy: { flex: 1, marginLeft: 7 },
  sectionTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },
  sectionDescription: {
    color: colors.navy72,
    fontFamily: fonts.poppins.light,
    fontSize: 14,
    lineHeight: 21,
    marginTop: -3,
    marginLeft: 6,
  },

  label: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },

  input: {
    color: colors.navy,
    fontFamily: fonts.poppins.light,
    fontSize: 16,
    paddingVertical: 0,
    includeFontPadding: false,
  },

  // Phone
  phoneField: {
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.inputFillStrong,
    overflow: 'hidden',
  },
  phoneOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(66,158,189,0.06)',
  },
  codeRow: {
    position: 'absolute',
    left: 12,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  codeText: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
    includeFontPadding: false,
  },
  codeChevron: { marginLeft: 4, marginTop: 1 },
  phoneIcon: { position: 'absolute', left: 119, top: 15.7 },
  phoneInput: {
    position: 'absolute',
    left: 136,
    right: 16,
    top: 0,
    bottom: 0,
  },

  // Email
  emailField: {
    height: 51,
    borderRadius: 25,
    backgroundColor: colors.inputFillStrong,
  },
  emailIcon: { position: 'absolute', left: 38, top: 13 },
  emailInput: {
    position: 'absolute',
    left: 81,
    right: 16,
    top: 0,
    bottom: 0,
  },

  // Password
  passwordField: {
    height: 59.5,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    backgroundColor: colors.inputFill,
  },
  unlockIcon: { position: 'absolute', left: 35, top: 14.8 },
  passwordInput: {
    position: 'absolute',
    left: 82,
    right: 56,
    top: 0,
    bottom: 0,
    color: colors.skyBlue,
  },
  passwordHidden: { letterSpacing: 2 },
  eyeButton: { position: 'absolute', right: 23.4, top: 16.6 },

  signUpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  signUpPrompt: {
    color: colors.grey,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  signUpAction: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 13,
    lineHeight: 20,
    textDecorationLine: 'underline',
  },
});
