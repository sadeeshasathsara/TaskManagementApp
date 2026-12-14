import tw from '../../theme/tw';

const styles = {
  base: tw`min-h-[52px] rounded-xl flex-row items-center justify-center px-5 gap-2.5`,
  compact: tw`min-h-[42px] px-4 rounded-xl`,
  primary: tw`bg-brand`,
  secondary: tw`bg-surface border border-line-strong`,
  danger: tw`bg-danger`,
  dangerSoft: tw`bg-danger-soft border border-danger-border`,
  ghost: tw`bg-transparent`,
  disabled: tw`opacity-45`,
  label: tw`text-[15px] font-semibold tracking-tight`,
  labelCompact: tw`text-[14px] font-semibold`,
};

export default styles;
