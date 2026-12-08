import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Dark navy screen background (top -> middle -> bottom).
export const backgroundGradient = {
  stops: [
    [0, '#112035'],
    [0.5, '#243343'],
    [1, '#162435'],
  ],
};

// Offsets are Figma y − 39 (status bar). Frame width 412.
export default createStyles({
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },

  header: {
    height: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  list: { gap: 6.5, paddingTop: 8, paddingBottom: 32 },
  row: {
    height: 74,
    paddingLeft: 21,
    paddingRight: 51,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.12)',
    boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.15)',
  },
  avatar: { width: 44, height: 44 },
  name: {
    flex: 1,
    marginLeft: 18,
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  chevron: { marginLeft: 12, marginBottom: 10 },
});
