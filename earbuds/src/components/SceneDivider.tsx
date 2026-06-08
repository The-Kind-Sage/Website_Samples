import { motion } from 'framer-motion';

const colorMap: Record<string, string> = {
  teal: '#00d4aa',
  'cyber-orange': '#ff6b2c',
  'teal-glow': '#00ffd5',
  copper: '#b87333',
};

interface SceneDividerProps {
  fromColor?: string;
  toColor?: string;
}

export default function SceneDivider({ fromColor = 'teal', toColor = 'cyber-orange' }: SceneDividerProps) {
  const from = colorMap[fromColor] || colorMap.teal;
  const to = colorMap[toColor] || colorMap['cyber-orange'];

  return (
    <div className="relative w-full py-20 sm:py-28 flex items-center justify-center">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="w-full max-w-xs h-px origin-center"
        style={{
          background: `linear-gradient(90deg, transparent, ${from}, ${to}, transparent)`,
          opacity: 0.3,
        }}
      />
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute w-2 h-2 rounded-full bg-white/20"
      />
    </div>
  );
}
