import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';

export default StyleSheet.create({
  form: { gap: 16 },
  showPassword: { color: colors.accentText, fontWeight: '700', fontSize: 11 },
  phoneButton: {
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.blue,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  phoneButtonText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
});
