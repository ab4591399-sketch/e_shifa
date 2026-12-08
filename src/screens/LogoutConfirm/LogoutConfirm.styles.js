import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export default createStyles({
  root: { flex: 1, justifyContent: 'center' },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.68)' },
  pressed: { opacity: 0.8 },

  // 377x188 card at x13, vertically centred, 1px yellow outline.
  dialog: {
    marginLeft: 13,
    marginRight: 22,
    paddingTop: 17,
    paddingLeft: 34,
    paddingRight: 30,
    paddingBottom: 23,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: colors.yellow,
    backgroundColor: colors.white,
  },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  message: {
    marginTop: 8,
    color: colors.black,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  actions: {
    marginTop: 31,
    gap: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  cancelText: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  okay: {
    width: 100,
    height: 39,
    borderRadius: 19.5,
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
