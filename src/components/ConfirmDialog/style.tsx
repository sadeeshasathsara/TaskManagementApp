import tw from '../../theme/tw';

const styles = {
  backdrop: tw`flex-1 bg-black/50 items-center justify-center px-6`,
  card: tw`w-full max-w-[360px] bg-surface rounded-2xl border border-line p-5`,
  iconBadge: tw`w-11 h-11 rounded-xl items-center justify-center mb-3.5`,
  iconDanger: tw`bg-danger-soft`,
  iconBrand: tw`bg-brand-soft`,
  title: tw`text-[18px] font-bold text-ink tracking-tight`,
  message: tw`text-[14px] text-ink-secondary leading-5 mt-1.5`,
  actions: tw`flex-row gap-2.5 mt-5`,
  actionItem: tw`flex-1`,
};

export default styles;
