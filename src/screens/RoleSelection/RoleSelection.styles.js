import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const roleGradient = {
  stops: [
    [0.26442, '#FFFFFF'],
    [1, '#C4F5FF'],
  ],
};

// Image fill crop of "image 4" (patient photo) in Figma.
export const patientCrop = {
  width: '100.36%',
  height: '100%',
  left: '-0.5%',
  top: '3.39%',
};

export default createStyles({
  waveTop: { position: 'absolute', left: -72, top: -152.13 },
  waveBottom: { position: 'absolute', left: -95, bottom: -22 },

  header: { height: 160 },
  title: {
    position: 'absolute',
    left: 52,
    top: 66,
    color: colors.navy,
    fontFamily: fonts.poppins.extraBold,
    fontSize: 40,
    lineHeight: 45,
  },
  underline: { position: 'absolute', left: 52, top: 157 },
  logo: { position: 'absolute', right: 32, top: 0.7 },

  photo: {
    alignSelf: 'center',
    width: 190,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.yellow,
    overflow: 'hidden',
  },
  patientPhoto: { height: 178, marginTop: 40 },
  doctorPhoto: { height: 178, marginTop: 44 },
  doctorImage: { width: '100%', height: '100%' },

  button: {
    alignSelf: 'center',
    width: 280,
    marginTop: -18,
    borderRadius: 25,
    backgroundColor: colors.navy,
    boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
  },
  lastButton: { marginBottom: 36 },
  buttonText: {
    color: colors.white,
    fontFamily: fonts.poppins.bold,
    fontSize: 24,
    lineHeight: 40,
    textAlign: 'center',
  },
});
