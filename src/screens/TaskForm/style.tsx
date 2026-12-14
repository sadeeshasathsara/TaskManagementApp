import tw from '../../theme/tw';

const styles = {
  safe: tw`flex-1 bg-canvas`,
  scrollContent: tw`px-4 pt-4 pb-10 gap-4`,
  card: tw`bg-surface rounded-2xl border border-line p-4 gap-4`,
  sectionLabel: tw`text-[12px] font-bold uppercase tracking-wider text-muted`,

  statusRow: tw`flex-row gap-2`,
  statusBtn: tw`flex-1 py-2.5 rounded-xl bg-canvas border border-line items-center justify-center`,
  statusBtnActive: tw`bg-brand-soft border-brand`,
  statusText: tw`text-[12px] font-semibold text-ink-secondary`,
  statusTextActive: tw`text-brand font-bold`,

  rateQtyRow: tw`flex-row gap-3 items-start`,
  rateCol: tw`flex-1 min-w-0`,
  qtyCol: tw`w-[38%] min-w-[124px] max-w-[164px]`,

  totalBanner: tw`bg-brand-soft border border-brand-border rounded-xl px-4 py-3 flex-row items-center justify-between gap-3`,
  totalLeft: tw`flex-1 min-w-0`,
  totalFormula: tw`text-[12px] font-medium text-brand`,
  totalLabel: tw`text-[11px] font-semibold uppercase tracking-wider text-brand/80`,
  totalAmount: tw`text-[18px] font-bold text-brand shrink-0 max-w-[52%] text-right`,

  footer: tw`bg-surface border-t border-line px-4 pt-3`,
  footerRow: tw`flex-row gap-2.5`,
};

export default styles;
