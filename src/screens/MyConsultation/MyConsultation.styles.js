import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const screenGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.78, '#FFFFFF'],
    [1, '#A8EAF6'],
  ],
};

export default createStyles({
  flex: { flex: 1 },
  content: { paddingBottom: 40 },


  tabsScroll: { flexGrow: 0, marginTop: 4 },
  tabsContent: { flexGrow: 1 },
  tabs: {
    flexGrow: 1,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#B1B1B1',
  },
  tab: { paddingHorizontal: 12, paddingBottom: 4 },
  tabText: {
    color: '#8A8A8A',
    fontFamily: fonts.inter.regular,
    fontSize: 15,
    lineHeight: 20,
  },
  tabTextActive: { color: '#303030' },
  tabIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -1,
    height: 1,
    backgroundColor: '#303030',
  },

  empty: { alignItems: 'center' },
  illustration: { width: 309, height: 215, marginTop: 64, marginLeft: 9 },
  title: {
    marginTop: 17,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 22,
    lineHeight: 33,
  },
  body: {
    marginTop: 12,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'center',
  },

  tips: {
    width: 329,
    marginTop: 28,
    marginLeft: 5,
    paddingTop: 4,
    paddingLeft: 20,
    paddingBottom: 8,
    flexDirection: 'row',
    borderRadius: 10,
    backgroundColor: '#DAF6FB',
  },
  bulb: { marginTop: 2 },
  tipsCopy: { marginLeft: 18 },
  tipsTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  tip: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 28,
  },

  cta: { marginTop: 32 },
});
