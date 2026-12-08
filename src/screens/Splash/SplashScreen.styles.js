import colors from '../../theme/colors';
import { createStyles } from '../../theme/scale';

export default createStyles({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  center: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  logo: { width: '76%', maxWidth: 330, height: 245 },
  tagline: { color: colors.accentText, fontSize: 15, fontWeight: '600', marginTop: 10 },
  footer: { color: colors.muted, fontSize: 11, paddingBottom: 8 },
});
