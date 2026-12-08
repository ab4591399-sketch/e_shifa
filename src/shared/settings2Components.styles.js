import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { createStyles } from '../theme/scale';

// Radial fill of the light-cyan cards: near-white centre -> #CCEBF1 edges.
export const cardGradient = [
  [0, '#F6FDFE'],
  [1, '#CCEBF1'],
];

export default createStyles({
  pressed: { opacity: 0.8 },

  // Light-cyan card (Notifications / Privacy & Security frames).
  card: {
    minHeight: 79.5,
    paddingLeft: 16,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#CCEBF1',
  },
  iconTile: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.skyBlue,
  },
  cardCopy: { flex: 1, marginLeft: 13, marginRight: 8 },
  cardTitle: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 14,
    lineHeight: 20,
  },
  cardDescription: {
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },

  switchTrack: {
    width: 44,
    height: 24,
    borderRadius: 9999,
    backgroundColor: colors.yellow,
  },
  switchTrackOff: { backgroundColor: '#CBD5E1' },
  switchKnob: {
    position: 'absolute',
    top: 2,
    left: 22,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.navy,
  },
  switchKnobOff: { left: 2, backgroundColor: colors.white },

  // Full-page form body: flex so a bottom CTA can sit at the end.
  formContent: { flexGrow: 1, paddingBottom: 24 },
});
