import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Scene1() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.95]);

  return (
    <section
      ref={ref}
      id="scene1"
      className="relative w-full min-h-[110vh] py-40 sm:py-56 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient lighting effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-teal/[0.06] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-[10%] w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] bg-cyber-orange/[0.04] rounded-full blur-[150px]" />
      </div>

      {/* Reflective floor */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-obsidian-light/20 to-transparent" />

      <motion.div style={{ y, opacity, scale, marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 flex flex-col items-center w-full max-w-7xl px-4 sm:px-6 lg:px-8">


        {/* Scene heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-center mb-8 sm:mb-12"
        >
          <span className="text-white">From </span>
          <span className="bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">Darkness,</span>
          <br className="hidden sm:block" />
          <span className="text-white"> Precision Emerges</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-sm sm:text-base leading-relaxed text-center max-w-xl mx-auto mb-20 sm:mb-28 px-4"
        >
          The charging case sits on a dark, reflective surface. The lid snaps open in slow motion
          as a faint teal LED light pulses from inside, casting sharp shadows.
        </motion.p>

        {/* Product image — FULL WIDTH */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotateX: 10 }}
          whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          {/* Glow behind product */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[70%] h-[50%] bg-teal/[0.08] rounded-full blur-[100px]" />
          </div>

          <div className="relative w-full max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto" style={{ maskImage: 'radial-gradient(ellipse 85% 80% at 50% 50%, black 35%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 50% 50%, black 35%, transparent 100%)' }}>
            <motion.img
              src="/images/case-closed.png"
              alt="AURORA Charging Case"
              className="w-full h-auto object-contain"
              whileInView={{
                filter: ['brightness(0.2)', 'brightness(1)'],
              }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: 'easeOut' }}
            />
          </div>

          {/* LED pulse indicator */}
          <motion.div
            className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-teal"
            animate={{
              boxShadow: [
                '0 0 10px rgba(0, 212, 170, 0.3)',
                '0 0 50px rgba(0, 212, 170, 0.8)',
                '0 0 10px rgba(0, 212, 170, 0.3)',
              ],
              scale: [1, 1.4, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Shimmer */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, transparent 40%, rgba(0,212,170,0.06) 50%, transparent 60%)',
              animation: 'shimmer 4s ease-in-out infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </motion.div>


      </motion.div>
    </section>
  );
}
