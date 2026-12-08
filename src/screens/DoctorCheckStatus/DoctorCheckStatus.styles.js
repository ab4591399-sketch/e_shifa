import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Bottom glow behind the CTA / tab bar: white -> #A0E7F5.
export const bottomGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.63, '#BBEBF5'],
    [1, '#A0E7F5'],
  ],
};

// Offsets are Figma y − 39 (status bar). Frame width 412.
export default createStyles({
  flex: { flex: 1 },
  content: { paddingBottom: 36 },
  bottomGlow: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 176 },

  header: {
    height: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: { paddingVertical: 4 },

  tabsScroll: { flexGrow: 0, marginTop: 12, marginRight: 12 },
  tabs: {
    flexGrow: 1,
    gap: 2,
    borderBottomWidth: 1,
    borderBottomColor: '#B1B1B1',
  },
  tab: { paddingHorizontal: 12, paddingBottom: 4 },
  tabSelected: {
    marginBottom: -1,
    borderBottomWidth: 1,
    borderBottomColor: '#303030',
  },
  tabText: {
    color: '#767676',
    fontFamily: fonts.inter.regular,
    fontSize: 16,
    lineHeight: 20,
  },
  tabTextSelected: { color: '#303030' },

  illustration: { width: 310, height: 216, marginTop: 83, marginLeft: 56 },
  title: {
    marginTop: 17,
    marginRight: 9,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  subtitle: {
    marginTop: 13,
    marginLeft: 10,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 24,
  },

  tipCard: {
    marginTop: 27,
    marginHorizontal: 24,
    paddingTop: 6,
    paddingLeft: 20,
    paddingBottom: 8,
    gap: 17,
    flexDirection: 'row',
    borderRadius: 12,
    backgroundColor: '#DAF6FB',
  },
  tipIcon: { marginTop: 1 },
  tipCopy: { flex: 1 },
  tipTitle: {
    marginBottom: -3,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  tipText: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 28,
  },

  cta: { marginTop: 40 },
  ctaLeftIcon: { marginRight: 17 },
  ctaRightIcon: { marginLeft: 17 },
});
