import { createStyles } from '../../theme/scale';

export const DARK_BG = '#16304E';

// Offsets are Figma y - 39 (status bar).
export default createStyles({
  // Fixed top bar (stays put while the body scrolls).
  topBar: { height: 56, justifyContent: 'center', backgroundColor: DARK_BG },
  back: { alignSelf: 'flex-start', marginLeft: 18, padding: 4 },
  logo: { alignSelf: 'center', marginTop: 29 },

  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 11,
    marginTop: 45,
  },

  // Standard PillButton; only its vertical placement is set here.
  cta: { marginTop: 'auto', marginBottom: 48 },
});
