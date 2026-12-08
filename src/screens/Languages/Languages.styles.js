import { createStyles } from '../../theme/scale';

// The illustration fills the space left above the tab bar (never cut off):
// at most its design size (164x382), shrinking on short screens.
export default createStyles({
  illustrationBox: {
    flex: 1,
    minHeight: 180,
    maxHeight: 382,
    marginTop: 32,
    marginBottom: 8,
    alignItems: 'center',
  },
  illustration: { flex: 1, width: 164, maxHeight: 382 },
});
