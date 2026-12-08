import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Full-page form under the settings header (same metrics as Change PIN).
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
    marginTop: 28,
    marginLeft: 32,
    marginBottom: 4,
    color: colors.black,
    fontFamily: fonts.poppins.light,
    fontSize: 12,
    lineHeight: 18,
  },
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
    letterSpacing: 2,
    includeFontPadding: false,
  },
  leadingIcon: { position: 'absolute', left: 18, top: 15.5 },
  trailingIcon: { position: 'absolute', right: 14, top: 15.5 },

  forgot: { alignSelf: 'flex-end', marginTop: 12, marginRight: 28 },
  forgotText: {
    color: colors.teal,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 12,
    lineHeight: 16,
    textDecorationLine: 'underline',
  },

  cta: { marginTop: 32 },
});
