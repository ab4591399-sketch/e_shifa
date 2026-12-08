import { SETTINGS_BG } from '../../shared/SettingsComponents';
import { createStyles } from '../../theme/scale';

// Offsets are Figma y - 39 (status bar).
export default createStyles({
  header: { height: 115, marginTop: 0, backgroundColor: SETTINGS_BG },
  headerRow: { marginTop: 35, marginLeft: 16 },
  back: { marginRight: 14 },
  title: { fontSize: 20, lineHeight: 30 },
  logo: { top: 18, right: 9 },

  list: { gap: 9, marginLeft: 12, marginRight: 12 },
});
