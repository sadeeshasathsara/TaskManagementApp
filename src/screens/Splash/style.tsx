import tw from '../../theme/tw';

const styles = {
  container: tw`flex-1 bg-brand items-center justify-center px-8`,
  centerWrap: tw`items-center`,
  logoFrame: tw`w-24 h-24 rounded-3xl overflow-hidden border border-white/20 mb-5`,
  logoImg: tw`w-full h-full`,
  appName: tw`text-[26px] font-bold text-white tracking-tight`,
  tagline: tw`text-[13px] text-white/75 mt-1.5 tracking-wide`,
  loaderTrack: tw`w-36 h-1 bg-white/20 rounded-full overflow-hidden mt-10`,
  loaderBar: tw`h-full bg-white rounded-full`,
  footerVersion: tw`absolute bottom-8 text-[11px] text-white/55 font-medium`,
};

export default styles;
