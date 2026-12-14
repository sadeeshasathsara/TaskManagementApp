import tw from '../../theme/tw';

const styles = {
  container: tw`w-full`,
  labelRow: tw`flex-row items-center justify-between mb-1.5`,
  label: tw`text-[13px] font-semibold text-ink tracking-tight`,
  required: tw`text-danger`,
  hint: tw`text-[12px] text-muted`,
  inputWrap: tw`min-h-[50px] bg-surface border border-line rounded-xl flex-row items-center px-3.5`,
  inputWrapFocused: tw`border-brand bg-surface`,
  inputWrapError: tw`border-danger bg-surface`,
  inputWrapMultiline: tw`min-h-[104px] items-start py-3`,
  prefixBox: tw`pr-2.5 mr-2.5 border-r border-line py-0.5`,
  prefixText: tw`text-[13px] font-semibold text-ink-secondary`,
  input: tw`flex-1 text-[15px] text-ink py-2.5`,
  inputMultiline: tw`min-h-[82px] py-0`,
  rightButton: tw`pl-2.5 py-1.5 items-center justify-center`,
  errorRow: tw`flex-row items-center gap-1.5 mt-1.5`,
  errorText: tw`text-[12px] text-danger font-medium flex-1`,
};

export default styles;
