import { SKILL_GLOW_FALLBACK, SKILL_RING_FALLBACK } from '../../constants/defaults';
import TiltCard from '../interactive/TiltCard';

type Props = {
  category: string;
  icon: string;
  skills: string[];
  gradient?: string;
  glow?: string;
  ring?: string;
};

const SkillCategoryCard = ({ category, icon, skills, gradient, glow, ring }: Props) => {
  const grad = gradient || 'from-violet-600 to-indigo-600';
  const cardGlow = glow || SKILL_GLOW_FALLBACK;
  const cardRing = ring || SKILL_RING_FALLBACK;

  return (
    <TiltCard intensity={9} className={`h-full ${cardGlow}`}>
      <div
        className={`p-6 sm:p-10 rounded-3xl sm:rounded-[40px] glass border ${cardRing} relative overflow-hidden group h-full transition-shadow duration-300 hover:brightness-110`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-[0.07] group-hover:opacity-[0.14] transition-opacity`}
        />
        <div
          className={`relative w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center text-lg sm:text-2xl font-mono text-white shadow-lg mb-5 sm:mb-8`}
        >
          {icon}
        </div>
        <h3 className="relative font-futuristic font-bold text-sm sm:text-lg mb-4 sm:mb-8 tracking-widest">
          {category}
        </h3>
        <div className="relative flex flex-wrap gap-2">
          {skills.map((s) => (
            <span
              key={s}
              className="skill-tag-pill px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-[11px] font-mono border transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
};

export default SkillCategoryCard;
