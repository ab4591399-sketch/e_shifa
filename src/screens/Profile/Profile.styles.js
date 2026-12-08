import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

const muted = '#245770';

// The "Profile" PNG has no status bar: offsets are measured from its top.
export default createStyles({
  pressed: { opacity: 0.7 },

  header: { height: 110, marginTop: 0, backgroundColor: '#F3FCFD' },
  headerRow: { marginTop: 36.5, marginLeft: 12 },
  back: { marginRight: 24 },
  logo: { top: 25, right: 22 },

  card: {
    marginTop: 28,
    marginHorizontal: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 12px 0px rgba(5,63,92,0.15)',
  },
  avatarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: colors.navy,
    overflow: 'hidden',
  },
  avatar: { width: 92, height: 92, borderRadius: 46 },
  cardCopy: { flex: 1, marginLeft: 16 },
  name: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 18,
    lineHeight: 26,
  },
  email: {
    color: muted,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  emailRule: {
    alignSelf: 'stretch',
    height: 1,
    marginTop: 6,
    backgroundColor: '#D2E4E3',
  },
  tagline: {
    marginTop: 6,
    color: muted,
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  editButton: {
    alignSelf: 'flex-start',
    height: 32,
    marginTop: 10,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  editText: {
    color: '#C98A0C',
    fontFamily: fonts.poppins.medium,
    fontSize: 13,
    lineHeight: 19,
  },

  sectionTitle: {
    marginTop: 32,
    marginHorizontal: 24,
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 15,
    lineHeight: 22,
  },
  personal: { marginTop: 12, marginHorizontal: 24 },
  contact: { marginTop: 20, marginHorizontal: 24 },
  groupTitle: {
    color: colors.navy,
    fontFamily: fonts.poppins.medium,
    fontSize: 13,
    lineHeight: 19,
  },
  groupRows: { marginTop: 4, gap: 2 },
  detail: {
    color: colors.skyBlue,
    fontFamily: fonts.poppins.regular,
    fontSize: 13,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    marginTop: 20,
    marginHorizontal: 24,
    backgroundColor: colors.navy,
  },

  cta: { marginTop: 40, marginBottom: 24 },
});
