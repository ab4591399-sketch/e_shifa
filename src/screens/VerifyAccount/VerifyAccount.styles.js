import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';

export default StyleSheet.create({
  illustrationWrap: {
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    backgroundColor: colors.backgroundSoft,
    borderRadius: 24,
  },
  illustration: { width: 150, height: 150 },
  form: { gap: 16 },
  resend: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 24 },
  resendText: { color: colors.muted, fontSize: 12 },
  resendAction: { color: colors.accentText, fontWeight: '700', fontSize: 12 },
});
