import tw from '../../theme/tw';

const styles = {
  container: tw`bg-surface border-t border-line flex-row items-center justify-around px-3 pt-2`,
  tabBtn: tw`flex-1 items-center justify-center py-1.5 gap-1`,
  tabLabel: tw`text-[11px] font-semibold text-muted`,
  tabLabelActive: tw`text-brand`,
  indicator: tw`w-5 h-0.5 rounded-full bg-brand mt-0.5`,
  indicatorHidden: tw`w-5 h-0.5 mt-0.5 opacity-0`,
  createBtn: tw`flex-row items-center gap-1.5 bg-brand px-4 py-2.5 rounded-xl mx-2`,
  createLabel: tw`text-[13px] font-semibold text-white`,
};

export default styles;
