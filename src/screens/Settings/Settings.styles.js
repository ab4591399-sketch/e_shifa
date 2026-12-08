import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets from the PNG export (Figma y - 39).
export default createStyles({
  pressed: { opacity: 0.8 },

  // Band: y 35-123, colour #F3FCFD (starts 4px under the status bar line).
  header: { height: 89, marginTop: -4, backgroundColor: '#F3FCFD' },
  headerRow: { height: 33, marginTop: 28.5, marginLeft: 17 },
  back: { width: 20, height: 33, marginRight: 16 },
  title: { fontSize: 22, lineHeight: 33 },
  logo: { top: 14, right: 11 },

  sectionTitle: {
    marginTop: 22.5,
    marginLeft: 34,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },

  account: {
    height: 80,
    marginTop: 10,
    marginLeft: 16,
    marginRight: 11,
    paddingHorizontal: 14,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: colors.navy,
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  accountCopy: { flex: 1 },
  accountName: {
    color: colors.lightBlue,
    fontFamily: fonts.poppins.bold,
    fontSize: 15,
    lineHeight: 22,
  },
  accountEmail: {
    color: colors.white,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  avatar: {
    width: 56,
    height: 56,
    marginRight: 14,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 6,
    overflow: 'hidden',
    backgroundColor: colors.skyBlue,
    borderWidth: 2,
    borderColor: colors.lightBlue,
  },

  rows: { gap: 13, marginTop: 22 },
});
