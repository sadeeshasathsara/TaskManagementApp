import tw from '../../theme/tw';

const styles = {
  safe: tw`flex-1 bg-canvas`,
  header: tw`px-4 pt-3 pb-3`,
  headerTitle: tw`text-[22px] font-bold text-ink tracking-tight`,
  headerSub: tw`text-[13px] text-muted mt-0.5`,

  scrollContent: tw`px-4 pb-8 gap-3.5`,

  identityCard: tw`bg-surface rounded-2xl border border-line p-5 flex-row items-center gap-4`,
  avatar: tw`w-14 h-14 rounded-2xl bg-brand items-center justify-center shrink-0`,
  avatarText: tw`text-[20px] font-bold text-white`,
  identityMeta: tw`flex-1 min-w-0`,
  name: tw`text-[18px] font-bold text-ink tracking-tight`,
  roleText: tw`text-[13px] font-medium text-ink-secondary mt-0.5`,
  email: tw`text-[12px] text-muted mt-0.5`,

  statsRow: tw`flex-row gap-2.5`,
  statCard: tw`flex-1 min-w-0 bg-surface rounded-2xl border border-line p-3.5`,
  statLabel: tw`text-[11px] font-semibold text-muted`,
  statValue: tw`text-[20px] font-bold text-ink mt-1`,

  card: tw`bg-surface rounded-2xl border border-line px-4 py-1`,
  sectionHeading: tw`text-[12px] font-bold uppercase tracking-wider text-muted px-1 mt-1`,
  infoRow: tw`flex-row items-center justify-between gap-3 py-3.5 border-b border-line`,
  infoRowLast: tw`border-b-0`,
  infoLeft: tw`flex-row items-center gap-2.5 shrink-0`,
  infoLabel: tw`text-[14px] text-ink-secondary`,
  infoValue: tw`text-[14px] font-semibold text-ink flex-1 min-w-0 text-right`,

  signOutWrap: tw`mt-2`,
  versionText: tw`text-center text-[12px] text-muted mt-2`,
};

export default styles;
