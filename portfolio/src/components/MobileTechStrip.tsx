import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';

type Tech = { icon: string; label: string };

type Props = {
  techStack: Tech[];
  iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>>;
};

const MobileTechStrip = ({ techStack, iconMap }: Props) => (
  <div className="lg:hidden mt-6 w-full min-w-0 max-w-full">
    <div className="flex flex-wrap gap-2 w-full">
      {techStack.map((tech, i) => {
        const Icon = iconMap[tech.icon] || Code2;
        return (
          <motion.div
            key={`${tech.label}-${i}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass px-3 py-2 rounded-xl flex items-center gap-2 max-w-full"
          >
            <Icon size={14} className="opacity-70 shrink-0" strokeWidth={1.5} />
            <span className="text-[10px] font-mono tracking-wide truncate">{tech.label}</span>
          </motion.div>
        );
      })}
    </div>
  </div>
);

export default MobileTechStrip;
