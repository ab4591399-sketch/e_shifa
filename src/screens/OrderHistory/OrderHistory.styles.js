import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets are measured from the bottom of the 39px Figma status bar.
export default createStyles({
  header: {
    height: 56,
    marginTop: 4,
    paddingLeft: 20,
    paddingRight: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 17 },
  headerTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 27,
  },

  tabsWrap: { marginTop: 24 },
  tabs: { flexGrow: 1 },
  tab: {
    paddingHorizontal: 13,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#B1B1B1',
  },
  tabActive: { borderBottomColor: '#303030' },
  tabText: {
    color: '#767676',
    fontFamily: fonts.inter.regular,
    fontSize: 15.5,
    lineHeight: 20,
  },
  tabTextActive: { color: '#303030' },

  body: { flex: 1 },
  bodyContent: { paddingBottom: 24 },
  illustration: { width: 308, height: 208, marginTop: 64, alignSelf: 'center' },
  emptyTitle: {
    marginTop: 15,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  emptyText: {
    marginTop: 9,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
  },
  cta: {
    height: 51,
    marginTop: 37,
    marginLeft: 48,
    marginRight: 44,
    gap: 23,
    borderRadius: 25.5,
    backgroundColor: colors.navy,
  },
  ctaText: {
    marginRight: 1,
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 27,
  },
});
