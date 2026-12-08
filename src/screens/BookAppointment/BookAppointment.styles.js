import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Dark palette of this frame (not part of the app tokens).
export const BG = '#181A20';
const CARD = '#1F222A';
const BLUE = '#246BFD';

export default createStyles({
  headerBar: { backgroundColor: BG },
  header: {
    height: 60,
    paddingLeft: 10,
    paddingRight: 20,
    gap: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flexShrink: 1,
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 28,
  },

  sectionTitle: {
    marginTop: 31,
    marginLeft: 17,
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },
  hourTitle: { marginTop: 21 },
  firstSection: { marginTop: 12 },

  calendar: {
    marginTop: 21,
    marginHorizontal: 16,
    paddingTop: 15,
    paddingHorizontal: 10,
    paddingBottom: 16,
    borderRadius: 20,
    backgroundColor: CARD,
  },
  monthRow: {
    height: 26,
    paddingLeft: 17,
    paddingRight: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  month: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  monthArrows: { flexDirection: 'row', alignItems: 'center', gap: 17 },
  week: { height: 40, flexDirection: 'row' },
  weekHeader: { marginTop: 11 },
  cell: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  weekday: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 18,
  },
  day: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayActive: { backgroundColor: BLUE },
  dayText: {
    color: colors.white,
    fontFamily: fonts.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  dayTextActive: { color: colors.white, fontFamily: fonts.poppins.bold },
  dayTextPast: { color: '#5A5E6B' },
  arrowDisabled: { opacity: 0.35 },

  hours: {
    marginTop: 21,
    marginHorizontal: 10,
    rowGap: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  slotCell: { width: '33.333%', paddingHorizontal: 6 },
  slot: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: BLUE,
    borderRadius: 20,
  },
  slotActive: { backgroundColor: BLUE },
  slotText: {
    color: BLUE,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 15,
    lineHeight: 22,
  },
  slotTextActive: { color: colors.white },

  cta: { marginTop: 36, marginBottom: 32 },
});
