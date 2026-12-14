import tw from '../../theme/tw';

const styles = {
  host: tw`absolute left-4 right-4 z-50`,
  pill: tw`flex-row items-center gap-2.5 px-4 py-3 rounded-xl border shadow-sm`,
  successPill: tw`bg-ink border-ink`,
  errorPill: tw`bg-danger border-danger`,
  infoPill: tw`bg-surface border-line-strong`,
  text: tw`flex-1 text-[13px] font-semibold`,
  textLight: tw`text-white`,
  textDark: tw`text-ink`,
};

export default styles;
