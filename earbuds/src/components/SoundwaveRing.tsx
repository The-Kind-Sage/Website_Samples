import { motion } from 'framer-motion';

export default function SoundwaveRing() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[0, 0.6, 1.2, 1.8, 2.4].map((delay, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-teal/20"
          initial={{ width: '5%', height: '5%', opacity: 0.7 }}
          animate={{
            width: ['5%', '90%'],
            height: ['5%', '90%'],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 3.5,
            delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
