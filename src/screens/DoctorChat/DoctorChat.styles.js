import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Horizontal fill: aqua edges, warm cream centre.
export const backgroundGradient = {
  x1: 0,
  y1: 0,
  x2: 1,
  y2: 0,
  stops: [
    [0, '#C5F4FE'],
    [0.5, '#FEF9E0'],
    [1, '#C5F5FE'],
  ],
};

const BUBBLE_WIDTH = 258;

// Offsets are Figma y − 39 (status bar). Frame width 390, height 968.
export default createStyles({
  flex: { flex: 1 },
  pressed: { opacity: 0.7 },

  header: {
    height: 64,
    paddingLeft: 16,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.navy,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginLeft: 14 },
  name: {
    flex: 1,
    marginLeft: 11,
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },
  actions: { marginLeft: 8, flexDirection: 'row', alignItems: 'center', gap: 18 },

  messages: { paddingTop: 24, paddingBottom: 20 },
  dayPill: {
    width: 64,
    height: 21,
    marginBottom: 28,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: '#54A0BA',
  },
  dayText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 11,
    lineHeight: 16,
  },

  messageRow: {
    marginBottom: 23,
    gap: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  messageRowIn: { paddingLeft: 17 },
  messageRowOut: { justifyContent: 'flex-end', paddingRight: 18 },
  bubble: {
    width: BUBBLE_WIDTH,
    minHeight: 37,
    paddingVertical: 2,
    justifyContent: 'center',
    borderRadius: 19,
  },
  bubbleIn: {
    paddingLeft: 22,
    paddingRight: 14,
    borderBottomLeftRadius: 4,
    backgroundColor: '#CFEFFF',
  },
  bubbleOut: {
    paddingLeft: 18,
    paddingRight: 8,
    borderBottomRightRadius: 4,
    backgroundColor: '#00679B',
  },
  tailIn: { position: 'absolute', left: -4, bottom: 0 },
  tailOut: { position: 'absolute', right: -4, bottom: 0 },
  bubbleText: {
    fontFamily: fonts.poppins.regular,
    fontSize: 10,
    lineHeight: 17,
  },
  bubbleTextIn: { color: colors.navy },
  bubbleTextOut: { color: colors.white, textAlign: 'justify' },
  time: {
    color: '#2F86AE',
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 14,
  },

  composer: {
    height: 36,
    marginTop: 8,
    marginLeft: 27,
    marginRight: 24,
    marginBottom: 48,
    paddingLeft: 14,
    paddingRight: 17,
    gap: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#00476B',
    boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.2)',
  },
  input: {
    flex: 1,
    height: 36,
    marginLeft: 13,
    padding: 0,
    color: colors.white,
    fontFamily: fonts.poppins.regular,
    fontSize: 16,
  },
});
