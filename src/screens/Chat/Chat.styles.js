import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { createStyles } from '../../theme/scale';

// Horizontal cyan -> cream -> cyan backdrop behind the messages.
export const screenGradient = {
  x1: 0,
  y1: 0,
  x2: 1,
  y2: 0,
  stops: [
    [0, '#C5F4FE'],
    [0.5, '#FEF8E0'],
    [1, '#C6F5FD'],
  ],
};

const SENT = '#00679B';
const RECEIVED = '#CFEFFF';

export default createStyles({
  flex: { flex: 1 },

  headerBar: { backgroundColor: colors.navy },
  header: {
    height: 64,
    paddingLeft: 18,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.navy,
  },
  back: { height: 44, justifyContent: 'center' },
  avatar: { width: 40, height: 40, marginLeft: 13, borderRadius: 20 },
  name: {
    flex: 1,
    marginLeft: 12,
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 19,
    lineHeight: 26,
  },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 17 },
  more: { marginLeft: 3 },

  messages: { paddingTop: 26, paddingBottom: 24, gap: 26 },
  today: {
    width: 67,
    height: 21,
    marginBottom: 15,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: '#54A0BA',
  },
  todayText: {
    color: colors.white,
    fontFamily: fonts.poppins.semiBold,
    fontSize: 12,
    lineHeight: 18,
  },

  messageRow: { flexDirection: 'row', alignItems: 'flex-end' },
  rowMine: { justifyContent: 'flex-end', paddingRight: 19, paddingLeft: 12 },
  rowTheirs: {
    flexDirection: 'row-reverse',
    justifyContent: 'flex-end',
    paddingLeft: 30,
    paddingRight: 12,
  },
  time: {
    marginHorizontal: 15,
    marginBottom: 2,
    color: SENT,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },

  bubble: {
    maxWidth: '72%',
    minHeight: 36,
    paddingHorizontal: 12,
    paddingVertical: 3,
    justifyContent: 'center',
    borderRadius: 18,
  },
  bubbleMine: { backgroundColor: SENT },
  bubbleTheirs: { backgroundColor: RECEIVED },
  textMine: {
    color: colors.white,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 17,
  },
  textTheirs: {
    color: colors.navy,
    fontFamily: fonts.poppins.regular,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'right',
  },
  tailMine: { position: 'absolute', right: -10, bottom: -1 },
  tailTheirs: { position: 'absolute', left: -10, bottom: -1 },

  composer: {
    height: 36,
    marginTop: 8,
    marginHorizontal: 28,
    marginBottom: 14,
    paddingLeft: 14,
    paddingRight: 17,
    gap: 7,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#00476B',
  },
  input: {
    flex: 1,
    height: 36,
    marginLeft: 13,
    padding: 0,
    color: colors.white,
    fontFamily: fonts.poppins.regular,
    fontSize: 16,
  },
  sendButton: { width: 20, alignItems: 'center' },
});
