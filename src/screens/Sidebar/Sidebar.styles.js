import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets are Figma y minus the 39pt status bar.
export default createStyles({
  root: { flex: 1, flexDirection: 'row' },
  pressed: { opacity: 0.6 },

  drawer: {
    width: 364,
    maxWidth: '88%',
    backgroundColor: colors.white,
  },
  scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)' },

  // Avatar 89x89 at x23 y80; text column at x138.
  profileRow: { marginTop: 41, paddingLeft: 23, flexDirection: 'row' },
  avatar: {
    width: 89,
    height: 89,
    borderRadius: 44.5,
    borderWidth: 1,
    borderColor: colors.skyBlue,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
  },
  profileCopy: { flex: 1, marginTop: 7, marginLeft: 26, paddingRight: 12 },
  name: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  username: {
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  verify: {
    marginTop: 8,
    color: '#59D178',
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },

  // Light panel from y187 to the bottom, 1px yellow outline, r50 top corners.
  panel: {
    flex: 1,
    marginTop: 18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: colors.yellow,
    backgroundColor: '#F3FCFD',
    overflow: 'hidden',
  },
  menu: { paddingTop: 35, paddingBottom: 8 },
  item: { height: 66, flexDirection: 'row', alignItems: 'center' },
  itemIcon: {
    width: 40,
    marginLeft: 34,
    marginRight: 35,
    alignItems: 'center',
  },
  itemLabel: {
    flexShrink: 1,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  logoutLabel: { color: '#FF383C' },
});
