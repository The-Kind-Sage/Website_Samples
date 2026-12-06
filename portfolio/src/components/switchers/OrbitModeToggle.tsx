import { motion } from 'framer-motion';

type Props = {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
};

const sunRays = Array.from({ length: 8 }, (_, i) => i * 45);

const OrbitModeToggle = ({ isDark, onToggle, className = '' }: Props) => {
  const modeClass = isDark ? 'theme-toggle-dark' : 'theme-toggle-light';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      data-cursor="interactive"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`theme-toggle-reference ${modeClass} ${className}`}
    >
      <motion.span
        className="theme-toggle-art"
        aria-hidden="true"
        animate={{ x: isDark ? 23 : 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      >
        {isDark ? (
          <span className="theme-toggle-moon">
            <span className="theme-toggle-star theme-toggle-star-one" />
            <span className="theme-toggle-star theme-toggle-star-two" />
            <span className="theme-toggle-star theme-toggle-star-three" />
          </span>
        ) : (
          <span className="theme-toggle-sun">
            {sunRays.map((rotation) => (
              <span
                key={rotation}
                className="theme-toggle-sun-ray"
                style={{ transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-10px)` }}
              />
            ))}
          </span>
        )}
      </motion.span>
      <motion.span
        className="theme-toggle-knob"
        aria-hidden="true"
        animate={{ x: isDark ? 0 : 28 }}
        transition={{ type: 'spring', stiffness: 520, damping: 34, mass: 0.55 }}
      />
    </motion.button>
  );
};

export default OrbitModeToggle;
