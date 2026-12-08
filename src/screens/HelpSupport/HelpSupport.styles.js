import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Offsets are Figma y - 39 (status bar).
export default createStyles({
  header: { height: 97, marginTop: 0 },
  headerRow: { marginTop: 31 },
  logo: { top: 16, right: 14 },

  list: { marginTop: 17 },
  row: { paddingLeft: 14, paddingRight: 23 },
  label: { fontFamily: fonts.inter.medium },
  tile: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
  },
});
