import tw from '../../theme/tw';

const styles = {
  container: tw`w-full`,
  labelRow: tw`flex-row items-center justify-between mb-1.5`,
  label: tw`text-[13px] font-semibold text-ink tracking-tight`,
  required: tw`text-danger`,
  stepperWrap: tw`h-[50px] bg-surface border border-line rounded-xl flex-row items-center p-1`,
  stepperWrapError: tw`border-danger`,
  stepBtn: tw`w-10 h-10 rounded-lg bg-well items-center justify-center`,
  stepBtnDisabled: tw`opacity-35`,
  valueInput: tw`flex-1 text-center text-[16px] font-bold text-ink px-2`,
  errorText: tw`text-[12px] text-danger font-medium mt-1.5`,
};

export default styles;
