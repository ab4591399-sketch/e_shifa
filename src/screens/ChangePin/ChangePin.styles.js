import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Full-page form under the settings header (Figma units, scaled).
export default createStyles({
  subtitle: {
    marginTop: 24,
    marginHorizontal: 24,
    color: colors.slate,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  label: {
    marginLeft: 32,
    marginBottom: 4,
    color: colors.black,
    fontFamily: fonts.poppins.light,
    fontSize: 12,
    lineHeight: 18,
  },
  currentLabel: { marginTop: 28 },
  newLabel: { marginTop: 16 },

  box: {
    height: 56,
    marginHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    backgroundColor: '#F3FCFD',
    justifyContent: 'center',
  },
  input: {
    marginLeft: 52,
    marginRight: 48,
    paddingVertical: 0,
    color: colors.deepInk,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    includeFontPadding: false,
  },
  currentInput: { letterSpacing: 2 },
  pinInput: {
    marginLeft: 53,
    fontFamily: fonts.jakarta.regular,
    fontSize: 13,
    letterSpacing: 1.3,
  },
  leadingIcon: { position: 'absolute', left: 18, top: 15.5 },
  trailingIcon: { position: 'absolute', right: 14, top: 15.5 },
  reloadIcon: { position: 'absolute', left: 21, top: 18.5 },
  checkIcon: { position: 'absolute', right: 10, top: 15.5 },

  terms: {
    flexDirection: 'row',
    minHeight: 84,
    marginTop: 28,
    marginHorizontal: 24,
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

  cta: { marginTop: 28 },
});
