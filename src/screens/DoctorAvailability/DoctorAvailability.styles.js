import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Horizontal fill: #ADDAFD -> #DEE8FF
export const bannerGradient = {
  x1: 0,
  y1: 0,
  x2: 1,
  y2: 0,
  stops: [
    [0, '#ADDAFD'],
    [1, '#DEE8FF'],
  ],
};

// Image fill crop of the doctor avatar in Figma.
export const avatarCrop = {
  width: '183.51%',
  height: '100%',
  left: '-41.76%',
  top: 0,
};

const cardShadow =
  '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)';

// Offsets below are measured from the top of the header (Figma y).
export default createStyles({
  // Solid backing for the fixed top bar (content scrolls under it).
  fixedHeader: { backgroundColor: colors.availabilityBg, zIndex: 1 },

  profileBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.05)',
  },

  intro: { gap: 4, marginTop: 40, marginLeft: 24, marginRight: 23 },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 20,
    lineHeight: 34,
    letterSpacing: -0.65,
  },
  description: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
  },

  banner: {
    marginLeft: 24,
    marginRight: 23,
    padding: 16,
    gap: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.05)',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.availabilityBg,
  },
  bannerCopy: { flex: 1 },
  bannerTitle: {
    color: colors.tealDark,
    fontFamily: fonts.inter.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },
  bannerText: {
    color: colors.tealMuted,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 15,
  },

  sectionLabel: {
    color: colors.ink,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  days: { gap: 8, marginTop: 5, marginLeft: 24, marginRight: 23 },
  dayRow: { flexDirection: 'row', gap: 6, paddingVertical: 4 },
  dayChip: {
    flex: 1,
    minWidth: 42,
    height: 44,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.chip,
  },
  dayChipSelected: {
    backgroundColor: colors.skyBlue,
    boxShadow: '0px 1px 1px 0px rgba(0,0,0,0.05)',
  },
  dayText: {
    color: colors.chipText,
    fontFamily: fonts.inter.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },
  dayTextSelected: { color: colors.white },

  shifts: { gap: 16, marginTop: 56, marginLeft: 22, marginRight: 25 },
  shiftCard: {
    gap: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.white,
    boxShadow: cardShadow,
  },
  shiftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  shiftInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  shiftIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shiftTitle: {
    color: colors.ink,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 18,
    lineHeight: 24.75,
  },
  shiftSubtitle: {
    color: colors.chipText,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  switchTrack: {
    width: 44,
    height: 24,
    borderRadius: 9999,
    backgroundColor: colors.skyBlue,
    boxShadow: 'inset 0px 2px 4px 0px rgba(0,0,0,0.05)',
  },
  switchTrackOff: { backgroundColor: '#CBD5E1' },
  switchKnob: {
    position: 'absolute',
    top: 2,
    left: 22,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  switchKnobOff: { left: 2 },

  timeRow: { flexDirection: 'row', gap: 8 },
  timeRowDisabled: { opacity: 0.45 },
  timeBox: {
    flex: 1,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    backgroundColor: colors.chip,
  },
  timeCopy: { gap: 2 },
  timeLabel: {
    color: colors.chipText,
    fontFamily: fonts.inter.semiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.44,
  },
  timeValueRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timeValue: {
    color: colors.ink,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },

  cta: {
    height: 48,
    gap: 8,
    marginTop: 36.5,
    marginLeft: 20,
    marginRight: 27,
    marginBottom: 56,
    borderRadius: 9999,
    backgroundColor: colors.navy,
    boxShadow:
      '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)',
  },
  ctaText: {
    color: colors.white,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
});
