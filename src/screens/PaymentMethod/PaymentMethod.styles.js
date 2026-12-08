import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets are measured from the bottom of the 39px Figma status bar.
export default createStyles({
  header: {
    height: 64,
    paddingLeft: 20,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E8F9FB',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  back: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },

  list: { flex: 1 },
  listContent: { paddingTop: 16, gap: 12, paddingBottom: 16 },
  method: {
    height: 64,
    marginLeft: 15,
    marginRight: 14,
    paddingLeft: 13,
    paddingRight: 21,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: colors.navy,
  },
  methodIdle: { backgroundColor: colors.white },
  pressed: { opacity: 0.85 },
  methodIcon: {
    width: 32,
    height: 32,
    marginRight: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
  },
  methodCopy: { flex: 1 },
  methodTitle: {
    color: colors.white,
    fontFamily: fonts.poppins.medium,
    fontSize: 14,
    lineHeight: 21,
  },
  idleTitle: { color: colors.navy },
  methodSubtitle: {
    color: colors.yellow,
    fontFamily: fonts.poppins.regular,
    fontSize: 10.5,
    lineHeight: 16,
  },
});
