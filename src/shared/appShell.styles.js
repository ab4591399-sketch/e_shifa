import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

// Icon/label colours of the bottom bars (icons use currentColor).
export const tabTint = {
  patient: colors.navy,
  patientActive: colors.navy, // the Figma patient bar has no distinct active style
  doctor: colors.navy,
  doctorActive: colors.tealDark, // #006780
};

// Measurements below are Figma units (412pt frame, status bar = top 39).
export default createStyles({
  pressed: { opacity: 0.7 },

  // MainHeader: logo 58x50 at y49 (10 below the status bar), x332;
  // hamburger 22x12 at x22 y72.
  header: {
    height: 50,
    marginTop: 10,
    paddingLeft: 22,
    paddingRight: 22,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  menu: { marginTop: 23 },

  // Patient bar: consult circle top y829, labels bottom y899, frame bottom 917.
  patientBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    boxShadow: '0px -6px 20px 0px rgba(5,63,92,0.10)',
  },
  patientSlot: { alignItems: 'center', gap: 2 },
  patientIconBox: {
    height: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  patientLabel: {
    fontFamily: fonts.inter.bold,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  consult: {
    width: 56,
    height: 56,
    // Floats above the bar's top edge without making the bar taller.
    marginTop: -26,
    marginBottom: 6,
    borderWidth: 4,
    borderColor: colors.white,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.yellow,
  },

  // Doctor bar: strip y822 -> bottom, chat circle y834-881, labels bottom y900.
  doctorBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    boxShadow: '0px -8px 24px -4px rgba(0,103,128,0.08)',
  },
  doctorSlot: { alignItems: 'center', gap: 4 },
  doctorIconBox: {
    height: 23,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  doctorLabel: {
    fontFamily: fonts.inter.semiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.44,
    textAlign: 'center',
  },
  chat: {
    width: 52,
    height: 52,
    marginTop: -26,
    marginBottom: 6,
    borderWidth: 4,
    borderColor: colors.white,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navy,
  },
});
