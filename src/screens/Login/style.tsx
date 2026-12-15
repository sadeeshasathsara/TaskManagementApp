import tw from '../../theme/tw';

const styles = {
  safe: tw`flex-1 bg-canvas`,
  scrollContent: tw`flex-grow justify-center px-6 py-8`,
  brandRow: tw`flex-row items-center gap-3.5 mb-8`,
  logoBox: tw`w-13 h-13 rounded-2xl overflow-hidden border border-line`,
  logoImg: tw`w-full h-full`,
  brandTitle: tw`text-[20px] font-bold text-ink tracking-tight`,
  brandSub: tw`text-[12px] text-muted mt-0.5`,

  heading: tw`text-[28px] font-bold text-ink tracking-tight`,
  subheading: tw`text-[14px] text-ink-secondary leading-5 mt-1.5 mb-6`,

  formCard: tw`bg-surface rounded-2xl border border-line p-5 gap-4`,
  errorBanner: tw`flex-row items-start gap-2.5 bg-danger-soft border border-danger-border rounded-xl p-3.5`,
  errorBannerText: tw`flex-1 text-[13px] text-danger font-medium leading-[18px]`,

  submitWrap: tw`mt-1`,

  serverTrigger: tw`mt-5 self-center flex-row items-center gap-1.5 px-3 py-2 rounded-lg`,
  serverTriggerText: tw`text-[12px] font-medium text-muted`,

  modalBackdrop: tw`flex-1 bg-black/50 items-center justify-center px-5`,
  modalCard: tw`w-full max-w-[380px] bg-surface rounded-2xl border border-line p-5`,
  modalTitle: tw`text-[17px] font-bold text-ink`,
  modalSub: tw`text-[13px] text-muted mt-1 mb-4 leading-5`,
  modalActions: tw`flex-row gap-2.5 mt-4`,
  modalResetBtn: tw`mt-2.5 self-center py-1.5 px-2`,
  modalResetText: tw`text-[12px] font-semibold text-muted`,
};

export default styles;
