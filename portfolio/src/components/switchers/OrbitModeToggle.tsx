import { motion } from 'framer-motion';

type Props = {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
};

const sunRays = Array.from({ length: 12 }, (_, i) => i * 30);

const OrbitModeToggle = ({ isDark, onToggle, className = '' }: Props) => {
  const modeClass = isDark ? 'theme-toggle-dark' : 'theme-toggle-light';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      data-cursor="interactive"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`theme-toggle-reference ${modeClass} ${className}`}
    >
      <span className="theme-toggle-art" aria-hidden="true">
        {isDark ? (
          <span className="theme-toggle-moon">
            <span className="theme-toggle-star theme-toggle-star-one">★</span>
            <span className="theme-toggle-star theme-toggle-star-two">★</span>
            <span className="theme-toggle-star theme-toggle-star-three">★</span>
          </span>
        ) : (
          <span className="theme-toggle-sun">
            {sunRays.map((rotation) => (
              <span
                key={rotation}
                className="theme-toggle-sun-ray"
                style={{ transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-19px)` }}
              />
            ))}
          </span>
        )}
      </span>
      <span className="theme-toggle-knob" aria-hidden="true" />
    </motion.button>
  );
};

export default OrbitModeToggle;
