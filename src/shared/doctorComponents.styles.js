import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

export default createStyles({
  header: {
    height: 64,
    paddingLeft: 12,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3FCFD',
    zIndex: 1,
    boxShadow: '0px 4px 20px 0px rgba(0,0,0,0.06)',
  },
  left: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },
});
