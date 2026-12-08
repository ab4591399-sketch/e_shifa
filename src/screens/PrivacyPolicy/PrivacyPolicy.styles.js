import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Light cyan wash: solid #ACEAF6 fixed bar, then the body fades
// from the bar's bottom colour to white (~250px in the design).
const BAR_BG = '#ACEAF6';
export const headerGradient = {
  stops: [
    [0, '#BCEFF8'],
    [1, '#FFFFFF'],
  ],
};

const body = {
  color: colors.navy,
  fontFamily: fonts.poppins.regular,
  fontSize: 14,
  lineHeight: 24,
};

// Offsets are Figma y - 39 (status bar).
export default createStyles({
  // Fixed top bar (stays put while the policy text scrolls).
  topBar: { backgroundColor: BAR_BG },
  header: { height: 64, marginTop: 0, backgroundColor: 'transparent' },
  headerRow: { marginTop: 14, marginLeft: 24 },
  back: { width: 24, marginRight: 14 },
  headerTitle: {
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 36,
  },
  logo: { top: 8, right: 16 },

  bodyWrap: { paddingTop: 16 },
  gradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 190 },

  introInset: { marginLeft: 28, marginRight: 18 },
  inset: { marginLeft: 33, marginRight: 19 },

  body,
  heading: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 20,
    lineHeight: 30,
  },
  link: { ...body, color: colors.yellow },
  linkNudge: { marginLeft: 30 },

  list: { marginLeft: 41, marginRight: 19 },
  listTight: { marginLeft: 33, marginRight: 19 },
  listRow: { flexDirection: 'row' },
  bullet: { ...body, width: 13 },
  bulletTight: { width: 8 },
  listText: { ...body, flex: 1 },

  divider: {
    height: 1,
    marginTop: 27,
    marginLeft: 41,
    width: 332,
    backgroundColor: '#BCBCBC',
    boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.12)',
  },

  // Standard PillButton; only its vertical placement is set here.
  cta: { marginTop: 48, marginBottom: 40 },
});
