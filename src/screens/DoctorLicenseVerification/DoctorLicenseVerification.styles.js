import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Horizontal fill: white -> #D2F8FF
export const licenseGradient = {
  x1: 0,
  y1: 0,
  x2: 1,
  y2: 0,
  stops: [
    [0, '#FFFFFF'],
    [1, '#D2F8FF'],
  ],
};

const smallLabel = {
  color: colors.navy,
  fontFamily: fonts.poppins.semiBold,
  fontSize: 11,
  lineHeight: 14,
  letterSpacing: 0.44,
};

// Offsets below are measured from the bottom of the status bar (Figma y - 39).
export default createStyles({
  // Solid backing for the fixed top bar (content scrolls under it).
  fixedHeader: { backgroundColor: colors.white, zIndex: 1 },

  heading: { marginTop: 37, marginLeft: 20, marginRight: 28 },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  description: {
    marginTop: 2,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
  },

  banner: {
    height: 72,
    marginTop: 16,
    marginLeft: 20,
    marginRight: 28,
    paddingLeft: 11,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(159,231,245,0.5)',
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  bannerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navy,
  },
  bannerCopy: { flex: 1, maxWidth: 256 },
  bannerTitle: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },
  bannerText: {
    color: colors.skyBlue,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },

  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  label: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },
  smallLabel,

  specialty: { gap: 6, marginTop: 35, marginLeft: 18, marginRight: 30 },
  qualifications: { gap: 6, marginTop: 19, marginLeft: 17, marginRight: 31 },
  inputCard: {
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 2px 0px rgba(0,0,0,0.25)',
  },
  strongShadow: { boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 20,
  },
  input: {
    paddingVertical: 0,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    includeFontPadding: false,
  },
  licenseLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  validBadge: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  licenseInput: { paddingRight: 32, letterSpacing: 0.35 },

  documentsHeader: {
    marginTop: 13,
    marginLeft: 18,
    marginRight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  uploadCard: {
    gap: 4,
    marginTop: 16,
    marginLeft: 18,
    marginRight: 30,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  uploadTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  uploadInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  docIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#B9EAFF',
  },
  docTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  docSubtitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  statusPill: {
    alignSelf: 'flex-start',
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: '#CFF3FF',
  },
  tapToUpload: { ...smallLabel, marginTop: 4, color: colors.skyBlue },

  experienceLabel: { marginTop: 30, marginLeft: 21 },
  dateRow: { flexDirection: 'row', gap: 8, marginTop: 15, marginLeft: 21, marginRight: 27 },
  dateBox: {
    flex: 1,
    height: 40,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  datePlaceholder: { color: '#9CA3AF' },
  dateInput: {
    paddingVertical: 0,
    color: '#1E1E1E',
    fontFamily: fonts.inter.regular,
    fontSize: 16,
    includeFontPadding: false,
  },

  feeLabel: { marginTop: 33, marginLeft: 28 },
  feeInput: { marginTop: 6, marginLeft: 28, marginRight: 128 },
  feeText: { fontSize: 14 },

  cta: {
    height: 48,
    gap: 8,
    marginTop: 47,
    marginLeft: 21,
    marginRight: 27,
    borderRadius: 9999,
    backgroundColor: colors.navy,
    boxShadow:
      '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)',
  },
  ctaText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  backLink: {
    height: 40,
    marginTop: 8,
    marginLeft: 21,
    marginRight: 27,
    marginBottom: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  backText: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },
});
