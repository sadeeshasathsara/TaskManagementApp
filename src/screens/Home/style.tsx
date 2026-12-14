import tw from '../../theme/tw';

const styles = {
  safe: tw`flex-1 bg-canvas`,
  topBar: tw`px-4 pt-3 pb-3 flex-row items-center justify-between gap-2.5`,
  brandLeft: tw`flex-row items-center gap-2.5 flex-1 min-w-0`,
  miniLogo: tw`w-9 h-9 rounded-xl overflow-hidden border border-line shrink-0`,
  miniLogoImg: tw`w-full h-full`,
  greeting: tw`text-[12px] text-muted font-medium`,
  userName: tw`text-[17px] font-bold text-ink tracking-tight`,
  branchPill: tw`flex-row items-center gap-1 bg-surface border border-line rounded-full px-2.5 py-1 max-w-[46%] shrink`,
  branchText: tw`text-[11px] font-semibold text-ink-secondary shrink`,

  summaryWrap: tw`px-4 pb-3`,
  summaryCard: tw`bg-surface rounded-2xl border border-line p-3.5 flex-row items-center`,
  summaryCell: tw`flex-1 min-w-0`,
  summaryDivider: tw`w-px h-8 bg-line mx-2.5`,
  summaryLabel: tw`text-[10px] font-semibold uppercase tracking-wider text-muted`,
  summaryValue: tw`text-[16px] font-bold text-ink mt-0.5`,
  summaryValueBrand: tw`text-[16px] font-bold text-brand mt-0.5`,

  controlsWrap: tw`px-4 pb-2`,
  searchBox: tw`flex-row items-center bg-surface border border-line rounded-xl px-3 h-11 gap-2`,
  searchInput: tw`flex-1 text-[14px] text-ink py-2`,

  filterScroll: tw`mt-2.5`,
  filterContent: tw`gap-2 pr-4`,
  filterChip: tw`px-3.5 py-1.5 rounded-full bg-surface border border-line`,
  filterChipActive: tw`bg-ink border-ink`,
  filterChipText: tw`text-[12px] font-semibold text-ink-secondary`,
  filterChipTextActive: tw`text-white`,

  sectionHeader: tw`flex-row items-center justify-between px-4 pt-2 pb-2`,
  sectionTitle: tw`text-[13px] font-bold uppercase tracking-wider text-muted`,
  sectionCount: tw`text-[12px] font-semibold text-ink-secondary`,

  listContent: tw`px-4 pb-6 pt-1`,

  emptyWrap: tw`bg-surface border border-line rounded-2xl p-7 items-center mt-4`,
  emptyIconBox: tw`w-12 h-12 rounded-2xl bg-brand-soft items-center justify-center mb-3`,
  emptyTitle: tw`text-[16px] font-bold text-ink`,
  emptyDesc: tw`text-[13px] text-muted text-center leading-5 mt-1 mb-5`,
};

export default styles;
