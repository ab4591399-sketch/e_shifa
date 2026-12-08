import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const HEADER_BG = '#F3FCFD';

export default createStyles({
  top: {
    borderBottomWidth: 2,
    borderBottomColor: colors.yellow,
  },
  // Light band behind the header; the lower half of the tab strip is white.
  band: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 95,
    backgroundColor: HEADER_BG,
  },

  tabsScroll: { flexGrow: 0, marginTop: 6 },
  tabs: { height: 55, flexDirection: 'row' },
  tab: { paddingTop: 18, paddingHorizontal: 6 },
  tabActive: {
    paddingTop: 12,
    paddingHorizontal: 9,
    backgroundColor: colors.skyBlue,
  },
  tabText: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  tabTextActive: { color: colors.white },

  body: { flex: 1 },
  content: { paddingBottom: 110 },
  empty: { alignItems: 'center' },
  illustration: { width: 313, height: 257, marginTop: 141 },
  emptyText: {
    marginTop: 17,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 22,
    lineHeight: 33,
  },

  fab: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    boxShadow: '0px 6px 14px 0px rgba(247,173,25,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
  },
  pressed: { opacity: 0.85 },
});
