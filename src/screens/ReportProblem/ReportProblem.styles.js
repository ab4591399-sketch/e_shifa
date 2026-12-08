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
  input: {
    flex: 1,
    minHeight: 240,
    marginTop: 16,
    marginHorizontal: 24,
    paddingTop: 14,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    backgroundColor: '#F3FCFD',
    color: colors.deepInk,
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  cta: { marginTop: 32 },
});
