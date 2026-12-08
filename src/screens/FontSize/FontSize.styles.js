import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets from the PNG export (Figma y - 39).
// The three "Aa" share a baseline at y 533; labels' caps start at y 556.
// Inter: line box (1.21 x size) bottom sits 0.24 x size under the baseline.
export default createStyles({
  header: { height: 86, marginTop: -4 },
  headerRow: { marginTop: 20.5, marginLeft: 9 },
  logo: { top: 5, right: 15 },
  list: { marginTop: 24 },

  samples: {
    marginTop: 80,
    marginHorizontal: 24,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-around',
  },
  column: { alignItems: 'center' },

  sample: { color: '#1F1F27', fontFamily: fonts.inter.bold },
  sampleSmall: { fontSize: 36, lineHeight: 44 },
  sampleMedium: { fontSize: 66, lineHeight: 80 },
  sampleLarge: { fontSize: 93, lineHeight: 113 },

  label: {
    color: '#FA7A3C',
    fontFamily: fonts.inter.bold,
    fontSize: 18,
    lineHeight: 22,
  },
  labelSmall: { marginTop: 10 },
  labelMedium: { marginTop: 2.7 },
  labelLarge: { marginTop: -3.8 },
});
