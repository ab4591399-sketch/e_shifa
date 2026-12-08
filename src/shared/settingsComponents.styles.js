import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

// Page background of the settings frames.
export const SETTINGS_BG = '#F3FCFD';

// Offsets measured on the "Languages" frame (Figma y - 39 for the status bar).
export default createStyles({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 24 },
  pressed: { opacity: 0.7 },

  header: {
    height: 91,
    marginTop: 3,
    backgroundColor: '#E8F9FB',
  },
  headerRow: {
    height: 36,
    marginTop: 25.5,
    marginLeft: 8,
    marginRight: 90,
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: {
    width: 15,
    height: 36,
    marginRight: 19,
    justifyContent: 'center',
  },
  title: {
    flexShrink: 1,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 36,
  },
  logo: { position: 'absolute', top: 23, right: 18 },

  navyList: {
    marginTop: 22,
    marginLeft: 13,
    marginRight: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    backgroundColor: colors.navy,
  },
  navyRow: {
    height: 64,
    paddingLeft: 15,
    paddingRight: 19,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navySeparator: { borderTopWidth: 1, borderTopColor: '#E2E8F0', height: 65 },
  navyIcon: { marginRight: 12 },
  navyLabel: {
    flex: 1,
    color: colors.white,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },

  radio: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.white,
  },
  radioDotSelected: { backgroundColor: colors.yellow },

  // White card rows on the Settings frame.
  cardRow: {
    height: 49,
    marginLeft: 16,
    marginRight: 11,
    paddingLeft: 8,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  cardIcon: {
    width: 24,
    height: 24,
    marginRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLabel: {
    flex: 1,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
});
