import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

// Sheet offsets are measured from the top of the white sheet
// ("forget Password": y 458, "Change Password": y 358).
export default createStyles({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0 },
  backdropImage: { width: '100%' },

  sheet: {
    flexGrow: 1,
    paddingBottom: 33,
    backgroundColor: colors.white,
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
  },
  handle: { position: 'absolute', top: 19, left: 0, right: 0 },
  back: { position: 'absolute', left: 29, top: 43, zIndex: 1 },

  title: {
    marginTop: 55.5,
    marginLeft: 13,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  subtitle: {
    marginTop: 3.5,
    marginLeft: 13,
    textAlign: 'center',
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },

  label: {
    marginTop: 13,
    marginLeft: 40,
    color: colors.black,
    fontFamily: fonts.poppins.light,
    fontSize: 12,
    lineHeight: 18,
  },
  box: {
    height: 59,
    marginTop: 1,
    marginLeft: 25,
    marginRight: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    backgroundColor: colors.inputFill,
    justifyContent: 'center',
  },
  boxConfirm: { borderRadius: 12 },
  input: {
    marginLeft: 52,
    marginRight: 52,
    paddingVertical: 0,
    color: colors.deepInk,
    includeFontPadding: false,
  },
  secretInput: {
    color: colors.grey,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    letterSpacing: 2,
  },
  confirmInput: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 13,
    letterSpacing: 1.3,
  },
  unlockIcon: { position: 'absolute', left: 18, top: 17.4 },
  eyeIcon: { position: 'absolute', right: 14, top: 17.4 },
  reloadIcon: { position: 'absolute', left: 21, top: 20.5 },
  checkIcon: { position: 'absolute', right: 10, top: 16.4 },

  cta: {
    height: 59,
    marginLeft: 25,
    marginRight: 16,
    borderRadius: 25,
    backgroundColor: colors.navy,
  },
  ctaText: {
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  ctaIcon: { marginLeft: 6 },
});
