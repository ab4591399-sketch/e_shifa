import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Dark navy page: slightly lighter in the middle, darker behind the tab bar.
export const screenGradient = {
  stops: [
    [0, '#111F34'],
    [0.5, '#243444'],
    [1, '#142233'],
  ],
};

export default createStyles({
  flex: { flex: 1 },
  content: { paddingBottom: 16 },

  header: {
    height: 60,
    paddingLeft: 10,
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
  headerTitle: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 28,
  },

  list: { marginTop: 4 },
  row: {
    height: 80,
    paddingLeft: 21,
    paddingRight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 3,
    borderTopColor: 'rgba(255,255,255,0.06)',
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.015)',
  },
  rowPressed: { backgroundColor: 'rgba(255,255,255,0.08)' },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  name: {
    flex: 1,
    marginLeft: 17,
    color: colors.white,
    fontFamily: fonts.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },
  chevron: { marginBottom: 12 },
});
