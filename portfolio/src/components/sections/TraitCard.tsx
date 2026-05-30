import type { LucideIcon } from 'lucide-react';
import { TRAIT_ICON_STYLES } from '../../constants/defaults';
import TiltCard from '../interactive/TiltCard';

type Props = {
  icon: LucideIcon;
  iconKey: string;
  label: string;
  desc: string;
};

const TraitCard = ({ icon: Icon, iconKey, label, desc }: Props) => {
  const style = TRAIT_ICON_STYLES[iconKey] || TRAIT_ICON_STYLES.Code2;

  return (
    <TiltCard intensity={8} className="h-full">
      <div className="p-5 sm:p-6 rounded-3xl sm:rounded-[32px] glass border border-[var(--glass-border)] hover:border-violet-400/30 hover:bg-white/[0.04] transition-colors flex sm:block gap-4 sm:gap-0 sm:space-y-4 h-full">
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl sm:rounded-2xl bg-gradient-to-br ${style.gradient} flex items-center justify-center ${style.glow}`}
        >
          <Icon size={22} className="text-white" strokeWidth={2.25} />
        </div>
        <div>
          <div className="font-bold text-[11px] sm:text-xs tracking-widest">{label}</div>
          <div className="text-[10px] sm:text-[11px] opacity-55 mt-0.5 sm:mt-1">{desc}</div>
        </div>
      </div>
    </TiltCard>
  );
};

export default TraitCard;
