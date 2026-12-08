import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

export default createStyles({
  bottomFade: { position: 'absolute', left: 0, right: 0, bottom: 0 },

  label: {
    marginBottom: 6,
    color: '#245770',
    fontFamily: fonts.poppins.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  box: {
    height: 58,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#429EBD',
    borderRadius: 10,
    backgroundColor: '#F3FCFD',
  },
  icon: { marginRight: 14 },
  input: {
    flex: 1,
    padding: 0,
    color: '#28405C',
    fontFamily: fonts.inter.regular,
    fontSize: 16,
  },
});
