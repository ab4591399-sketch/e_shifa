import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Figma y values below are relative to the bottom of the 39px status bar.
export default createStyles({
  screen: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.75)',
  },
  backdrop: { flex: 1 },
  pressed: { opacity: 0.7 },

  // Drawer: 364 wide, white top area, light panel from y148.
  drawer: { width: 364, backgroundColor: colors.white },
  profile: { flexDirection: 'row', marginTop: 41, marginLeft: 23 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    borderColor: '#65B0C9',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
  },
  profileCopy: { marginTop: 6, marginLeft: 27 },
  name: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  handle: {
    marginTop: 2,
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  verify: {
    marginTop: 8,
    color: '#34C759',
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },

  panel: {
    flex: 1,
    marginTop: 19,
    paddingTop: 36,
    gap: 14,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: colors.yellow,
    backgroundColor: '#F3FCFD',
  },
  item: { height: 44, flexDirection: 'row', alignItems: 'center' },
  itemIcon: { width: 26, marginLeft: 40, alignItems: 'center' },
  itemLabel: {
    marginLeft: 44,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  logoutLabel: { color: '#FF383C' },

  // Logout confirmation (dialog x13, 376x188, yellow outline).
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.68)',
  },
  dialog: {
    width: 376,
    marginLeft: 13,
    paddingTop: 16,
    paddingLeft: 34,
    paddingRight: 30,
    paddingBottom: 24,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: colors.yellow,
    backgroundColor: colors.white,
  },
  dialogTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  dialogBody: {
    marginTop: 2,
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 22,
  },
  dialogActions: {
    marginTop: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 28,
  },
  cancelText: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  okayButton: {
    width: 100,
    height: 39,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navy,
  },
  okayText: {
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
});
