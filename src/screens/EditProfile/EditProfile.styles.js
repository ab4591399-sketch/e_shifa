import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

const box = {
  height: 59,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: colors.skyBlue,
  backgroundColor: '#E8F9FB',
  justifyContent: 'center',
};

// Offsets from the PNG export (Figma y - 39).
export default createStyles({
  pressed: { opacity: 0.7 },

  // Band: y 35-118.
  header: { height: 84, marginTop: -4 },
  headerRow: { height: 33, marginTop: 17.5, marginLeft: 19 },
  back: { width: 16, height: 33, marginRight: 20 },
  title: { fontSize: 22, lineHeight: 33 },
  logo: { top: 13, right: 18 },

  // Yellow avatar overlaps the bottom of the header band (y 100-200).
  avatar: {
    width: 100,
    height: 100,
    marginTop: 20,
    alignSelf: 'center',
    borderRadius: 50,
    backgroundColor: colors.yellow,
  },
  avatarPerson: { position: 'absolute', left: 30, top: 27 },
  camera: { position: 'absolute', left: 70, top: 79 },

  label: {
    color: colors.black,
    fontFamily: fonts.poppins.light,
    fontSize: 12,
    lineHeight: 18,
  },
  box,
  input: {
    marginLeft: 52,
    marginRight: 16,
    paddingVertical: 0,
    color: colors.deepInk,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    includeFontPadding: false,
  },

  nameLabel: { marginTop: 9, marginLeft: 42 },
  nameBox: { marginTop: 1, marginLeft: 25, marginRight: 18 },
  nameIcon: { position: 'absolute', left: 18, top: 17.4 },

  mobileLabel: { marginTop: 18, marginLeft: 44 },
  mobileRow: {
    flexDirection: 'row',
    height: 50,
    marginTop: 1,
    marginLeft: 30,
    marginRight: 15,
  },
  countryBox: {
    ...box,
    width: 116,
    height: 50,
    borderRadius: 12,
    paddingLeft: 11,
  },
  countryText: {
    color: colors.grey,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 13,
    lineHeight: 24,
  },
  countryChevron: { position: 'absolute', right: 9, top: 14.25 },
  mobileBox: {
    ...box,
    flex: 1,
    height: 50,
    marginLeft: 8,
    borderRadius: 12,
    paddingHorizontal: 15,
  },
  mobileInput: {
    paddingVertical: 0,
    color: colors.deepInk,
    fontFamily: fonts.jakarta.semiBold,
    fontSize: 13,
    letterSpacing: 0.325,
    includeFontPadding: false,
  },

  emailLabel: { marginTop: 18, marginLeft: 46 },
  emailBox: { marginTop: 1, marginLeft: 30, marginRight: 19 },
  emailIcon: { position: 'absolute', left: 15, top: 17.4 },
  emailInput: { marginLeft: 49, color: colors.grey },
  helper: {
    marginTop: 2,
    marginLeft: 33,
    marginRight: 20,
    color: colors.grey,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },

  save: { marginTop: 28 },

  actions: { gap: 12, marginTop: 20, marginHorizontal: 24 },
  action: {
    height: 56,
    paddingLeft: 16,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6EAF0',
    backgroundColor: colors.white,
    boxShadow: '0px 2px 6px 0px rgba(5,63,92,0.08)',
  },
  actionDanger: { borderColor: '#F7C5C5', backgroundColor: '#FFF7F7' },
  actionIcon: { width: 24, alignItems: 'center' },
  actionText: {
    flex: 1,
    marginLeft: 16,
    color: colors.navy,
    fontFamily: fonts.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
  actionTextDanger: { color: '#E02424' },
});
