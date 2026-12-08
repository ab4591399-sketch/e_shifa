import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

export default createStyles({
  flex: { flex: 1 },
  fixedHeader: { zIndex: 2 },
  screen: { flex: 1, overflow: 'hidden' },
  scrollContent: { flexGrow: 1 },
  statusBar: { position: 'absolute', top: 0, left: 0, right: 0 },
  cropWindow: { overflow: 'hidden' },
  cropImage: { position: 'absolute' },
  logoTilt: { transform: [{ rotate: '-0.55deg' }] },
  pressed: { opacity: 0.85 },
  pill: {
    height: 52,
    paddingHorizontal: 24,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pillBlock: { alignSelf: 'stretch', marginHorizontal: 24 },
  pill_primary: {
    backgroundColor: colors.navy,
    boxShadow: '0px 6px 14px 0px rgba(5,63,92,0.22)',
  },
  pill_secondary: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.navy,
  },
  pill_light: { backgroundColor: colors.white },
  pillText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 22,
    includeFontPadding: false,
  },
  pillTextDark: { color: colors.navy },
  orRow: { flexDirection: 'row', alignItems: 'center' },
  orLine: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.divider,
    marginTop: 14,
  },
  orText: {
    marginHorizontal: 10,
    color: colors.navy,
    opacity: 0.8,
    fontFamily: fonts.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 82,
    height: 7,
    borderRadius: 10,
    backgroundColor: colors.handle,
  },
});
