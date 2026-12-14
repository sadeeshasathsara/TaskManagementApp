import tw from '../../theme/tw';

const styles = {
  container: tw`w-full`,
  headerRow: tw`flex-row items-center justify-between mb-1.5`,
  label: tw`text-[13px] font-semibold text-ink tracking-tight`,
  required: tw`text-danger`,
  modeBadge: tw`flex-row items-center gap-1 px-2.5 py-0.5 rounded-full bg-well`,
  modeBadgeTeam: tw`bg-brand-soft`,
  modeBadgeText: tw`text-[11px] font-semibold text-ink-secondary`,
  modeBadgeTextTeam: tw`text-brand`,

  modeSwitchRow: tw`flex-row bg-well p-1 rounded-xl mb-2.5`,
  modeOption: tw`flex-1 flex-row items-center justify-center gap-1.5 py-2 rounded-lg`,
  modeOptionActive: tw`bg-surface`,
  modeOptionText: tw`text-[13px] font-semibold text-muted`,
  modeOptionTextActive: tw`text-ink`,

  selectorBox: tw`bg-surface border border-line rounded-xl p-3`,
  selectorBoxError: tw`border-danger`,
  chipsWrap: tw`flex-row flex-wrap gap-2`,
  chip: tw`flex-row items-center gap-1.5 bg-canvas border border-line rounded-lg pl-2 pr-1.5 py-1.5 max-w-full`,
  chipAvatar: tw`w-5 h-5 rounded-full items-center justify-center shrink-0`,
  chipAvatarText: tw`text-[9px] font-bold`,
  chipName: tw`text-[12px] font-semibold text-ink shrink`,
  chipRemove: tw`p-0.5 shrink-0`,
  emptyPromptRow: tw`flex-row items-center justify-between gap-2 py-1`,
  emptyPromptText: tw`text-[14px] text-placeholder flex-1`,
  addMoreBtn: tw`flex-row items-center justify-center gap-1.5 mt-2.5 pt-2.5 border-t border-line`,
  addMoreText: tw`text-[13px] font-semibold text-brand`,
  errorRow: tw`flex-row items-center gap-1.5 mt-1.5`,
  errorText: tw`text-[12px] text-danger font-medium flex-1`,

  // Modal sheet
  sheetBackdrop: tw`flex-1 bg-black/50 justify-end`,
  sheetCard: tw`bg-canvas rounded-t-3xl h-[78%] border-t border-line`,
  sheetHandleWrap: tw`items-center pt-2.5 pb-1`,
  sheetHandle: tw`w-10 h-1 rounded-full bg-line-strong`,
  sheetHeader: tw`flex-row items-center justify-between gap-3 px-5 py-3 border-b border-line`,
  sheetTitle: tw`text-[17px] font-bold text-ink`,
  sheetSubtitle: tw`text-[12px] text-muted mt-0.5`,
  closeBtn: tw`w-9 h-9 rounded-xl bg-surface border border-line items-center justify-center shrink-0`,
  searchWrap: tw`px-4 pt-3 pb-2.5`,
  searchBox: tw`flex-row items-center bg-surface border border-line rounded-xl px-3 h-11 gap-2`,
  searchInput: tw`flex-1 text-[14px] text-ink py-2`,

  listFlex: tw`flex-1`,
  listContent: tw`px-4 pb-4 flex-grow`,
  empRow: tw`flex-row items-center bg-surface border border-line rounded-xl px-3.5 py-3 mb-2`,
  empRowSelected: tw`border-brand bg-brand-soft/45`,
  empAvatar: tw`w-9 h-9 rounded-full items-center justify-center mr-3 shrink-0`,
  empAvatarText: tw`text-[12px] font-bold`,
  empInfo: tw`flex-1 min-w-0 mr-2.5`,
  empName: tw`text-[14px] font-semibold text-ink`,
  empSub: tw`text-[12px] text-muted mt-0.5`,
  checkbox: tw`w-6 h-6 rounded-lg border-2 border-line-strong items-center justify-center shrink-0`,
  checkboxActive: tw`bg-brand border-brand`,

  emptyListWrap: tw`flex-1 items-center justify-center py-12 px-6`,
  emptyListTitle: tw`text-[15px] font-semibold text-ink mt-2.5`,
  emptyListSub: tw`text-[13px] text-muted text-center mt-1`,

  sheetFooter: tw`px-4 py-3 bg-surface border-t border-line`,
};

export default styles;
