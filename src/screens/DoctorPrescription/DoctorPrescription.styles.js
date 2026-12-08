import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Pad backdrop: teal strip on the left, light grey on the right.
export const tealGradient = {
  stops: [
    [0, '#00C8C8'],
    [1, '#00ABBE'],
  ],
};
export const greyGradient = {
  x1: 0,
  y1: 0,
  x2: 1,
  y2: 0,
  stops: [
    [0, '#E0E0E0'],
    [1, '#F1F1F1'],
  ],
};

const ink = '#1F3A5A';
const inkMuted = '#4A5A6A';
const rule = '#9AA4AE';

// Offsets are Figma y − 39 (status bar). Frame width 412.
export default createStyles({
  header: {
    height: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBar: { backgroundColor: colors.white },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  title: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },

  pad: {
    marginTop: 16,
    marginHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 36,
    paddingHorizontal: 22,
  },
  padTeal: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 122 },
  padGrey: { position: 'absolute', left: 122, right: 0, top: 0, bottom: 0 },

  paper: {
    minHeight: 445,
    paddingHorizontal: 20,
    paddingBottom: 14,
    overflow: 'hidden',
    backgroundColor: colors.white,
    boxShadow: '-4px 4px 10px 0px rgba(0,0,0,0.3)',
  },
  cornerTop: { position: 'absolute', top: 0, right: 0 },
  cornerBottom: { position: 'absolute', left: 0, bottom: 0 },

  doctorName: {
    marginTop: 22,
    color: '#3C5468',
    fontFamily: fonts.poppins.light,
    fontSize: 18,
    lineHeight: 26,
  },
  doctorPrefix: { color: ink, fontFamily: fonts.poppins.semiBold },
  qualification: {
    color: '#6A7F90',
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 2.5,
  },
  qualificationRule: {
    width: 56,
    height: 1,
    marginTop: 5,
    backgroundColor: '#6A7F90',
  },
  details: {
    marginTop: 5,
    color: ink,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1,
  },

  fields: { gap: 12, marginTop: 18 },
  fieldRow: { gap: 16, flexDirection: 'row' },
  field: { gap: 2 },
  fieldHalf: { flex: 1 },
  label: {
    color: inkMuted,
    fontFamily: fonts.poppins.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  input: {
    minHeight: 34,
    paddingVertical: 6,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: rule,
    color: ink,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  select: {
    height: 34,
    gap: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: rule,
  },
  selectText: {
    flex: 1,
    color: ink,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  placeholder: { color: '#A3AEB7' },

  medicines: { gap: 8, marginTop: 20 },
  rx: {
    color: ink,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  medicineRow: { gap: 8, flexDirection: 'row', alignItems: 'flex-end' },
  medicineIndex: {
    paddingBottom: 7,
    color: inkMuted,
    fontFamily: fonts.poppins.medium,
    fontSize: 13,
    lineHeight: 18,
  },
  medicineName: { flex: 1 },
  medicineDosage: { width: 90 },
  remove: {
    paddingBottom: 6,
    color: rule,
    fontFamily: fonts.poppins.medium,
    fontSize: 18,
    lineHeight: 22,
  },
  addMedicine: { alignSelf: 'flex-start', marginTop: 4, paddingVertical: 4 },
  addMedicineText: {
    color: '#0097A7',
    fontFamily: fonts.poppins.semiBold,
    fontSize: 13,
    lineHeight: 18,
  },

  signatureRow: {
    marginTop: 20,
    marginLeft: -8,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  caduceus: { width: 77, height: 60 },
  signature: { width: 110, alignItems: 'center' },
  signatureLine: { alignSelf: 'stretch', height: 1, backgroundColor: '#8D9AA6' },
  signatureText: {
    marginTop: 4,
    color: inkMuted,
    fontFamily: fonts.poppins.medium,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1,
  },

  footer: { gap: 4, marginTop: 14, alignItems: 'flex-end' },
  footerItem: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  footerText: {
    color: ink,
    fontFamily: fonts.poppins.medium,
    fontSize: 11,
    lineHeight: 16,
  },

  cta: { marginTop: 28, marginBottom: 32 },
});
