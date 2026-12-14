import tw from '../../theme/tw';

const styles = {
  card: tw`bg-surface rounded-2xl border border-line p-4 mb-3`,
  topRow: tw`flex-row items-start justify-between gap-3`,
  titleBlock: tw`flex-1 min-w-0`,
  title: tw`text-[16px] font-bold text-ink leading-5 tracking-tight`,
  commentRow: tw`flex-row items-start gap-1.5 mt-2`,
  commentText: tw`flex-1 min-w-0 text-[13px] text-ink-secondary leading-[18px]`,
  ledgerRow: tw`flex-row items-center justify-between gap-2 bg-canvas rounded-xl px-3 py-2.5 mt-3 border border-line/70`,
  ledgerCell: tw`flex-1 min-w-0`,
  ledgerLabel: tw`text-[10px] font-semibold uppercase tracking-wider text-muted`,
  ledgerValue: tw`text-[13px] font-bold text-ink mt-0.5`,
  ledgerTotalCell: tw`flex-1.25 min-w-0 items-end`,
  ledgerTotalValue: tw`text-[14px] font-bold text-brand mt-0.5`,
  footerRow: tw`flex-row items-center justify-between gap-2 mt-3 pt-3 border-t border-line`,
  assigneeGroup: tw`flex-row items-center flex-1 min-w-0`,
  avatarStack: tw`flex-row items-center mr-2 shrink-0`,
  avatar: tw`w-7 h-7 rounded-full items-center justify-center border-2 border-surface`,
  avatarOverlap: tw`-ml-2`,
  avatarText: tw`text-[10px] font-bold`,
  assigneeMeta: tw`flex-1 min-w-0`,
  assigneeName: tw`text-[13px] font-semibold text-ink`,
  modePill: tw`flex-row items-center gap-1 mt-0.5`,
  modeText: tw`text-[11px] font-medium text-muted flex-1`,
  quickActions: tw`flex-row items-center gap-1.5 shrink-0`,
  iconBtn: tw`w-8 h-8 rounded-lg bg-well items-center justify-center`,
  iconBtnDanger: tw`bg-danger-soft`,
};

export default styles;
