import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets from the PNG export (Figma y - 39). Preview block starts at y 379.
export default createStyles({
  header: { height: 77, marginTop: 13 },
  headerRow: { marginTop: 11, marginLeft: 9 },
  logo: { top: 13, right: 15 },
  list: { marginTop: 24 },

  previews: { height: 433, marginTop: 30 },
  previewHit: { position: 'absolute', top: 0, bottom: 0 },
  lightHit: { left: 13, width: 182 },
  darkHit: { left: 208, width: 180 },
  lightImage: { position: 'absolute', top: 1, left: 0, width: 181, height: 397 },
  darkImage: { position: 'absolute', top: 0, left: 4, width: 176, height: 396 },
  bar: {
    position: 'absolute',
    top: 411,
    width: 179,
    height: 22,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightBar: { left: 3, backgroundColor: '#8A8986' },
  darkBar: { left: 0, backgroundColor: colors.black },
  barText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 14,
    lineHeight: 21,
  },
});
