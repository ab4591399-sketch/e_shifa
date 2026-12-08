import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Figma fill: black -> #196EF7 at 50.48% of the 1365px frame (~650px below the status bar).
export const headerGradient = {
  stops: [
    [0, '#000000'],
    [1, '#196EF7'],
  ],
};

const box = {
  height: 59.5,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: colors.skyBlue,
  backgroundColor: colors.inputFill,
  justifyContent: 'center',
};

// Sheet offsets are measured from the top of the white sheet (Figma y - 311).
export default createStyles({
  // Fixed white top bar; the gradient hero + sheet scroll below it.
  fixedHeader: { backgroundColor: colors.white, zIndex: 1 },
  bar: {
    height: 56,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  barBack: { width: 32, height: 44, justifyContent: 'center' },
  barTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 27,
  },

  header: { height: 272 },
  headerGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 650 },
  logo: { alignSelf: 'center', marginTop: 17 },

  sheet: {
    flexGrow: 1,
    paddingBottom: 37.5,
    backgroundColor: colors.white,
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
  },
  handle: { position: 'absolute', top: 27.2, left: 0, right: 0 },

  title: {
    marginTop: 63.7,
    marginLeft: 13,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  subtitle: {
    marginTop: 4.3,
    marginLeft: 13,
    textAlign: 'center',
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },

  label: {
    color: colors.black,
    fontFamily: fonts.poppins.light,
    fontSize: 12,
    lineHeight: 18,
  },
  box,
  input: {
    marginLeft: 52,
    marginRight: 16,
    paddingVertical: 0,
    color: colors.deepInk,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    includeFontPadding: false,
  },
  leadingIcon: { position: 'absolute', left: 18, top: 17.6 },
  trailingIcon: { position: 'absolute', right: 14, top: 17.6 },

  nameLabel: { marginTop: 34, marginLeft: 41 },
  nameBox: { marginLeft: 25, marginRight: 18 },

  emailLabel: { marginTop: 18, marginLeft: 43 },
  emailBox: { marginLeft: 28, marginRight: 15 },
  emailIcon: { left: 15 },
  emailInput: { marginLeft: 49 },

  passwordLabel: { marginTop: 18, marginLeft: 43 },
  passwordInput: { marginRight: 52, color: colors.grey, letterSpacing: 2 },

  confirmLabel: { marginTop: 13.4, marginLeft: 39 },
  confirmBox: { marginLeft: 25, marginRight: 18, borderRadius: 12 },
  reloadIcon: { position: 'absolute', left: 21, top: 21.2 },
  confirmInput: {
    marginRight: 44,
    fontFamily: fonts.jakarta.regular,
    fontSize: 13,
    letterSpacing: 1.3,
  },
  matchIcon: { position: 'absolute', right: 10, top: 17.6 },

  mobileLabel: { marginTop: 21.3, marginLeft: 39 },
  mobileRow: {
    flexDirection: 'row',
    height: 50,
    marginTop: -2,
    marginLeft: 25,
    marginRight: 15,
  },
  countryBox: {
    ...box,
    width: 116,
    height: 50,
    borderRadius: 12,
    paddingLeft: 11,
  },
  countryText: {
    color: colors.grey,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 13,
    lineHeight: 24,
  },
  countryChevron: { position: 'absolute', right: 9, top: 14.25 },
  mobileBox: {
    ...box,
    flex: 1,
    height: 50,
    marginLeft: 8,
    borderRadius: 12,
    paddingHorizontal: 15,
  },
  mobileInput: {
    paddingVertical: 0,
    color: colors.deepInk,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 13,
    letterSpacing: 0.325,
    includeFontPadding: false,
  },

  dobRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    marginLeft: 25,
    marginRight: 15,
  },
  dobColumn: { flex: 1, gap: 4 },
  inlineLabel: { paddingLeft: 10 },
  smallBox: { ...box, height: 59.5, borderRadius: 12 },
  calendarIcon: { position: 'absolute', left: 12, top: 21.2 },
  dobInput: {
    paddingLeft: 37,
    paddingRight: 9,
    paddingVertical: 0,
    color: colors.deepInk,
    fontFamily: fonts.jakarta.medium,
    fontSize: 12,
    includeFontPadding: false,
  },
  genderBox: { paddingLeft: 13 },
  genderText: {
    color: colors.deepInk,
    fontFamily: fonts.jakarta.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  placeholder: { color: colors.grey },
  dobValue: { lineHeight: 18 },
  genderChevron: { position: 'absolute', right: 10, top: 21.7 },

  terms: {
    flexDirection: 'row',
    minHeight: 89,
    marginTop: 37,
    marginLeft: 25,
    marginRight: 15,
    padding: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(66,158,189,0.6)',
    backgroundColor: colors.inputFill,
  },
  checkbox: {
    width: 18,
    height: 18,
    marginTop: 1,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.navy,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: colors.navy, borderColor: 'transparent' },
  termsText: {
    flex: 1,
    marginLeft: 12,
    color: colors.slate,
    fontFamily: fonts.jakarta.regular,
    fontSize: 12,
    lineHeight: 16.5,
  },
  termsLink: {
    color: colors.teal,
    fontFamily: fonts.jakarta.semiBold,
    textDecorationLine: 'underline',
  },
  termsStrong: { color: colors.slateDark, fontFamily: fonts.jakarta.bold },

  continueButton: {
    height: 59.5,
    marginTop: 94,
    marginLeft: 25,
    marginRight: 15,
    borderRadius: 25,
    backgroundColor: colors.navy,
  },
  continueText: {
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  continueIcon: { position: 'absolute', right: 98 },

  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 13,
    marginLeft: 6,
  },
  signInPrompt: {
    color: colors.slateMuted,
    fontFamily: fonts.jakarta.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  signInAction: {
    color: colors.deepInk,
    fontFamily: fonts.jakarta.bold,
    fontSize: 12,
    lineHeight: 16,
  },
});
