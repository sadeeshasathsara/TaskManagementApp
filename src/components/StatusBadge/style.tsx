import tw from '../../theme/tw';

const styles = {
  badge: tw`w-[86px] py-1 px-2 rounded-md items-center justify-center border shrink-0`,
  label: tw`text-[11px] font-semibold tracking-wide text-center`,
  pendingBox: tw`bg-amber-soft border-amber-border`,
  pendingText: tw`text-amber`,
  inProgressBox: tw`bg-info-soft border-info/20`,
  inProgressText: tw`text-info`,
  completedBox: tw`bg-brand-soft border-brand-border`,
  completedText: tw`text-brand`,
};

export default styles;
