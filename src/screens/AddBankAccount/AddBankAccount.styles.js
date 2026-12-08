import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

const inputText = {
  color: '#28405C',
  fontFamily: fonts.poppins.regular,
  fontSize: 14,
  letterSpacing: 1,
};

const fieldBox = {
  height: 60,
  paddingLeft: 16,
  paddingRight: 12,
  borderWidth: 1,
  borderColor: colors.skyBlue,
  borderRadius: 10,
  backgroundColor: '#F3FCFD',
};

// Figma units (412 frame); scaled by createStyles.
export default createStyles({
  headerBar: { backgroundColor: colors.white },
  header: {
    height: 60,
    paddingLeft: 20,
    paddingRight: 20,
    gap: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: { width: 24, height: 24, justifyContent: 'center' },
  title: {
    flex: 1,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },
  subtitle: {
    marginTop: 4,
    marginLeft: 58,
    marginRight: 24,
    color: '#202020',
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },

  form: { marginHorizontal: 24 },
  firstField: { marginTop: 28 },
  field: { marginTop: 12 },
  label: {
    marginBottom: 4,
    marginLeft: 12,
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  box: fieldBox,
  input: inputText,
  select: { ...fieldBox, flexDirection: 'row', alignItems: 'center', gap: 16 },
  selectText: { ...inputText, flex: 1 },

  cta: { marginTop: 34, marginBottom: 32 },
});
