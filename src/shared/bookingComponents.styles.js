import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

export default createStyles({
  header: {
    height: 60,
    paddingLeft: 10,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flexShrink: 1,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },
  stars: { flexDirection: 'row', alignItems: 'center', gap: 3 },
});
