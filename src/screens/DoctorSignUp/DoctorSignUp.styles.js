import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const signUpGradient = {
  stops: [
    [0.26442, '#FFFFFF'],
    [1, '#C4F5FF'],
  ],
};

// CSS linear-gradient(157.27deg, #FFF 0%, rgba(66,158,189,.2) 50%, rgba(159,231,245,.2) 100%)
export const cardGradient = {
  x1: 0.305,
  y1: 0.04,
  x2: 0.695,
  y2: 0.96,
  stops: [
    [0, '#FFFFFF'],
    [0.5, '#429EBD', 0.2],
    [1, '#9FE7F5', 0.2],
  ],
};

// Image fill crop of "eShifa logo 4" (doctor photo) in Figma.
export const photoCrop = {
  width: '292.06%',
  height: '293.09%',
  left: '-100.18%',
  top: '-92.61%',
};

const shadow = '0px 1px 2px 0px rgba(0,0,0,0.05)';

// Offsets below are measured from the bottom of the status bar (Figma y - 39).
export default createStyles({
  pressed: { opacity: 0.85 },

  card: {
    marginTop: 11,
    marginLeft: 16,
    marginRight: 38,
    padding: 24,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    boxShadow: shadow,
  },
  cardCopy: { gap: 4 },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: colors.lightBlue,
  },
  badgeText: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.44,
  },
  cardTitle: {
    paddingTop: 4,
    color: colors.navy,
    fontFamily: fonts.jakarta.bold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.5,
  },
  cardDescription: {
    color: colors.skyBlue,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lightBlue,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.05)',
  },

  uploadRow: { height: 128, marginTop: 29 },
  uploadTitle: {
    position: 'absolute',
    left: 32,
    top: 3,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },
  uploadButton: {
    position: 'absolute',
    left: 32,
    top: 41,
    width: 114,
    height: 23,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.skyBlue,
  },
  uploadText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 23,
  },
  photo: { position: 'absolute', left: 230, top: 0, width: 128, height: 128 },

  form: { marginTop: 41, marginLeft: 14, marginRight: 18, gap: 16 },
  nameField: { marginRight: 22 },
  field: { gap: 6 },
  label: {
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  nameLabel: { fontFamily: fonts.poppins.light, paddingLeft: 18, marginBottom: 6 },
  emailLabel: { paddingLeft: 11 },
  phoneLabel: { paddingLeft: 21 },
  passwordLabel: { paddingLeft: 18 },
  confirmLabel: { paddingLeft: 21 },

  inputBox: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    backgroundColor: colors.white,
    boxShadow: shadow,
  },
  inputIcon: { position: 'absolute', left: 15.67, top: 15.67 },
  mailIcon: { top: 17.33 },
  phoneIcon: { left: 16.5, top: 16.5 },
  lockIcon: { left: 17.33, top: 14.83 },
  input: {
    paddingLeft: 44,
    paddingRight: 44,
    paddingVertical: 0,
    color: colors.ink,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    includeFontPadding: false,
  },
  eyeButton: { position: 'absolute', right: 14, top: 17.75 },
  matchIcon: { position: 'absolute', right: 14, top: 15.67 },

  phoneRow: { flexDirection: 'row', gap: 8 },
  countryCode: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: colors.white,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.05)',
  },
  flag: { color: colors.ink, fontSize: 18, lineHeight: 22 },
  codeText: {
    color: colors.grey,
    fontFamily: fonts.inter.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },
  phoneInputBox: { flex: 1 },

  terms: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginLeft: 40,
    marginRight: 43,
  },
  checkbox: {
    width: 20,
    height: 20,
    marginTop: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  checkboxChecked: {
    backgroundColor: colors.skyBlue,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.05)',
  },
  termsText: {
    flex: 1,
    color: colors.ink,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  termsLink: { color: colors.navy },

  cta: {
    height: 48,
    gap: 8,
    marginTop: 34,
    marginLeft: 16,
    marginRight: 38,
    borderRadius: 9999,
    backgroundColor: colors.navy,
  },
  ctaText: {
    color: colors.white,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  signIn: {
    marginTop: 12,
    marginLeft: 16,
    marginRight: 38,
    marginBottom: 40,
    paddingVertical: 8,
    alignItems: 'center',
  },
  signInText: {
    color: colors.skyBlue,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },
});
