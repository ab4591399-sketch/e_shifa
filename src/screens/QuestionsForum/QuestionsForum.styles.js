import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

const divider = '#B3D8E5';

// Offsets are measured from the bottom of the 39px Figma status bar.
export default createStyles({
  header: {
    height: 56,
    marginTop: 4,
    paddingLeft: 16,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  side: { width: 24, height: 24, justifyContent: 'center' },
  sideRight: { alignItems: 'flex-end' },
  title: {
    flex: 1,
    textAlign: 'center',
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 27,
  },

  list: { flex: 1 },
  listContent: { paddingTop: 20, paddingBottom: 140 },
  authorRow: {
    height: 49,
    paddingLeft: 26,
    paddingRight: 21,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: divider,
  },
  author: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  authorName: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 18,
  },
  answers: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  answersLabel: {
    color: 'rgba(5,63,92,0.7)',
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  badge: {
    width: 17,
    height: 17,
    borderRadius: 8.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.skyBlue,
  },
  badgeText: {
    color: colors.white,
    fontFamily: fonts.poppins.medium,
    fontSize: 11,
    lineHeight: 16,
  },
  question: {
    marginTop: 20,
    marginBottom: 18,
    paddingLeft: 26,
    paddingRight: 37,
    color: colors.skyBlue,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 22,
  },

  fab: {
    position: 'absolute',
    right: 21,
    width: 88,
    height: 84,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
  },
  pressed: { opacity: 0.85 },
});
