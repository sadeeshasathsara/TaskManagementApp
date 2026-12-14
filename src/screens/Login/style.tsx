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
};

export default styles;
