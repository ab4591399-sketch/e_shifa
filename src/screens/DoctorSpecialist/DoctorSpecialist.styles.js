import { StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const TILE_HEIGHT = 116;

export default createStyles({
  screenContent: { paddingBottom: 0 },
  headerBar: { backgroundColor: colors.navy },
  emptyBox: { height: TILE_HEIGHT },
  headerTitle: { color: colors.lightBlue },

  title: {
    marginTop: 4,
    marginLeft: 30,
    color: '#E1F9FE',
    fontFamily: fonts.poppins.medium,
    fontSize: 20,
    lineHeight: 30,
  },

  search: {
    height: 58,
    marginTop: 23,
    marginLeft: 20,
    marginRight: 24,
    paddingLeft: 32,
    paddingRight: 16,
    gap: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BA8213',
    borderRadius: 29,
  },
  searchInput: {
    flex: 1,
    height: 56,
    padding: 0,
    color: colors.white,
    fontFamily: fonts.poppins.regular,
    fontSize: 15,
  },

  sheet: {
    flexGrow: 1,
    marginTop: 23,
    paddingTop: 18,
    paddingLeft: 19,
    paddingRight: 17,
    paddingBottom: 30,
    gap: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.white,
  },
  row: { flexDirection: 'row', gap: 10 },
  spacer: { flex: 1 },
  tile: {
    flex: 1,
    height: TILE_HEIGHT,
    borderRadius: 14,
    overflow: 'hidden',
  },
  tileFill: { ...StyleSheet.absoluteFill },
  tileBody: { flex: 1, alignItems: 'center' },
  tileLabel: {
    color: colors.navy,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'center',
  },
  pressed: { opacity: 0.85 },
  empty: {
    marginTop: 40,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    textAlign: 'center',
  },
});
