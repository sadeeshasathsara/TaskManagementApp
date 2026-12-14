import tw from '../../theme/tw';

const styles = {
  container: tw`bg-canvas border-b border-line px-4 py-3 flex-row items-center justify-between`,
  leftGroup: tw`flex-row items-center flex-1 min-w-0 gap-2.5`,
  backButton: tw`w-10 h-10 rounded-xl bg-surface border border-line items-center justify-center shrink-0`,
  titleBlock: tw`flex-1 min-w-0`,
  title: tw`text-[18px] font-bold text-ink tracking-tight`,
  subtitle: tw`text-[12px] text-muted mt-0.5`,
  rightSlot: tw`flex-row items-center gap-2`,
};

export default styles;
