import tw from '../../theme/tw';

const styles = {
  safe: tw`flex-1 bg-canvas`,
  scrollContent: tw`px-4 pt-4 pb-10 gap-3.5`,

  heroCard: tw`bg-surface rounded-2xl border border-line p-4`,
  heroTop: tw`flex-row items-start justify-between gap-3`,
  heroTitle: tw`flex-1 min-w-0 text-[20px] font-bold text-ink leading-6 tracking-tight`,
  metaRow: tw`flex-row items-center gap-1.5 mt-2.5`,
  metaText: tw`text-[12px] text-muted flex-1`,

  statusSection: tw`mt-4 pt-3.5 border-t border-line`,
  statusLabel: tw`text-[11px] font-bold uppercase tracking-wider text-muted mb-2`,
  statusRow: tw`flex-row gap-2`,
  statusPill: tw`flex-1 py-2 px-1.5 rounded-xl bg-canvas border border-line items-center`,
  statusPillActive: tw`bg-brand-soft border-brand`,
  statusPillText: tw`text-[12px] font-semibold text-ink-secondary`,
  statusPillTextActive: tw`text-brand font-bold`,

  card: tw`bg-surface rounded-2xl border border-line p-4`,
  cardHeader: tw`flex-row items-center justify-between gap-2 mb-3`,
  cardTitle: tw`text-[12px] font-bold uppercase tracking-wider text-muted flex-1 min-w-0`,
  cardBadge: tw`flex-row items-center gap-1 bg-brand-soft px-2.5 py-1 rounded-full shrink-0`,
  cardBadgeText: tw`text-[11px] font-semibold text-brand`,

  ledgerGrid: tw`flex-row items-center bg-canvas rounded-xl p-3.5 border border-line/70`,
  ledgerItem: tw`flex-1 min-w-0`,
  ledgerDivider: tw`w-px h-9 bg-line mx-3`,
  ledgerLabel: tw`text-[11px] font-semibold text-muted`,
  ledgerValue: tw`text-[16px] font-bold text-ink mt-0.5`,
  totalRow: tw`flex-row items-center justify-between gap-3 mt-3 pt-3 border-t border-line`,
  totalLabel: tw`text-[14px] font-semibold text-ink-secondary shrink-0`,
  totalValue: tw`text-[20px] font-bold text-brand flex-1 text-right`,

  empRow: tw`flex-row items-center py-2.5 border-b border-line`,
  empRowLast: tw`border-b-0 pb-0`,
  empAvatar: tw`w-9 h-9 rounded-full items-center justify-center mr-3 shrink-0`,
  empAvatarText: tw`text-[12px] font-bold`,
  empInfo: tw`flex-1 min-w-0`,
  empName: tw`text-[14px] font-semibold text-ink`,
  empRole: tw`text-[12px] text-muted mt-0.5`,

  commentBody: tw`text-[14px] text-ink leading-[21px]`,
  commentEmpty: tw`text-[13px] text-muted italic`,

  footer: tw`bg-surface border-t border-line px-4 pt-3`,
  footerRow: tw`flex-row gap-2.5`,

  notFoundWrap: tw`flex-1 items-center justify-center px-6`,
  notFoundTitle: tw`text-[17px] font-bold text-ink mt-3`,
  notFoundDesc: tw`text-[13px] text-muted text-center mt-1 mb-5`,
};

export default styles;
