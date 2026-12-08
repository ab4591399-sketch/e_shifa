import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

export const screenGradient = {
  stops: [
    [0, '#FFFFFF'],
    [0.6, '#FFFFFF'],
    [1, '#EAFAFF'],
  ],
};

const blue = '#429EBD';

export default createStyles({
  flex: { flex: 1 },
  content: { paddingBottom: 24 },


  title: {
    marginTop: 4,
    marginLeft: 21,
    color: colors.navy,
    fontFamily: fonts.poppins.bold,
    fontSize: 20,
    lineHeight: 30,
  },
  subtitle: {
    marginTop: 6,
    marginLeft: 25,
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 14,
    lineHeight: 21,
  },

  search: {
    height: 57,
    marginTop: 30,
    marginHorizontal: 20,
    paddingLeft: 29,
    paddingRight: 16,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.lightBlue,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  searchInput: {
    flex: 1,
    height: 55,
    padding: 0,
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
  },

  tabs: {
    marginTop: 39,
    paddingLeft: 27,
    paddingRight: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tab: { minHeight: 21 },
  tabText: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  tabIndicator: {
    width: 20,
    height: 5,
    marginTop: -4,
    borderRadius: 3,
    backgroundColor: colors.yellow,
  },

  list: { marginTop: 22, marginHorizontal: 20, gap: 18 },
  empty: {
    marginTop: 24,
    color: colors.navy,
    fontFamily: fonts.inter.regular,
    fontSize: 14,
    textAlign: 'center',
  },

  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: colors.lightBlue,
    borderRadius: 12,
    backgroundColor: '#F7FDFF',
    boxShadow: '0px 2px 6px 0px rgba(5,63,92,0.06)',
  },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  photo: {
    width: 64,
    height: 64,
    borderWidth: 1,
    borderColor: blue,
    borderRadius: 10,
    backgroundColor: colors.navy,
  },
  cardInfo: { flex: 1, marginLeft: 14 },
  doctor: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  specialty: {
    marginTop: 4,
    color: blue,
    fontFamily: fonts.inter.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  divider: { height: 1, marginVertical: 14, backgroundColor: '#D5F3FA' },
  dateRow: {
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  requested: {
    flexShrink: 1,
    color: colors.navy,
    fontFamily: fonts.inter.medium,
    fontSize: 12,
    lineHeight: 18,
  },
  requestedDate: {
    color: blue,
    fontFamily: fonts.inter.semiBold,
    fontSize: 12,
    lineHeight: 18,
  },
  footer: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chip: {
    height: 28,
    paddingHorizontal: 12,
    gap: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
  },
  chipPending: { backgroundColor: '#FFF4CC' },
  chipAccepted: { backgroundColor: '#DCEBFF' },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  dotPending: { backgroundColor: '#F5B800' },
  dotAccepted: { backgroundColor: '#0056CE' },
  statusText: { fontFamily: fonts.inter.semiBold, fontSize: 12, lineHeight: 16 },
  statusTextPending: { color: '#8A6400' },
  statusTextAccepted: { color: '#0047AB' },
  viewText: {
    color: colors.navy,
    fontFamily: fonts.inter.semiBold,
    fontSize: 13,
    lineHeight: 18,
  },
});
