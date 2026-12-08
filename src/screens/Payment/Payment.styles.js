import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets are measured from the bottom of the 39px Figma status bar.
// Field heights follow the frame (58/60/57/52/60).
export default createStyles({
  header: {
    height: 64,
    paddingLeft: 20,
    gap: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3FCFD',
  },
  back: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },

  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 24, paddingBottom: 24 },
  firstField: { marginTop: 12 },
  field: { marginTop: 20 },
  row: { flexDirection: 'row', gap: 15 },
  half: { flex: 1 },

  label: {
    marginBottom: 3,
    marginLeft: 17,
    color: '#245770',
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  box: { height: 58, paddingLeft: 13, paddingRight: 16 },
  boxPassword: { height: 60, paddingLeft: 15, paddingRight: 17 },
  boxCard: { height: 57, paddingLeft: 22 },
  boxSmall: { height: 52, paddingLeft: 16 },
  boxHolder: { height: 60, paddingLeft: 24 },
  input: {
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 15.5,
  },
  inputDots: { letterSpacing: 1 },
  inputCenter: { textAlign: 'center' },
  inputHolder: { fontSize: 14 },

  proceed: { marginTop: 36 },
  cancel: { marginTop: 12 },
});
