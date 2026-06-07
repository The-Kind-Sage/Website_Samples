import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Scene2() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="scene2"
      className="relative w-full min-h-[110vh] py-40 sm:py-56 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-0 w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] bg-teal/[0.05] rounded-full blur-[200px]" />
        <div className="absolute bottom-[20%] left-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-cyber-orange/[0.05] rounded-full blur-[200px]" />
      </div>

      <motion.div style={{ y, opacity, marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">


        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-center mb-8 sm:mb-12"
        >
          <span className="text-white">Engineered </span>
          <span className="bg-gradient-to-r from-cyber-orange to-copper-light bg-clip-text text-transparent">Beyond</span>
          <br className="hidden sm:block" />
          <span className="text-white"> the Surface</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-sm sm:text-base leading-relaxed text-center max-w-xl mx-auto mb-20 sm:mb-28 px-4"
        >
          Driven by invisible magnetic force, the earbuds levitate from the case.
          The translucent shell separates mid-air, revealing copper drivers and precision microchips.
        </motion.p>

        {/* Two-panel layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center mt-4">
          {/* Left — Floating earbuds (LARGE) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center"
          >
            <div className="relative w-full">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[60%] h-[60%] bg-teal/[0.06] rounded-full blur-[80px]" />
              </div>

              {/* Floating animation */}
              <div style={{ animation: 'float 6s ease-in-out infinite' }}>
                <div className="relative w-full max-w-lg xl:max-w-xl mx-auto" style={{ maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)' }}>
                  <img
                    src="/images/earbuds-floating.png"
                    alt="AURORA Earbuds Levitating"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {/* Magnetic field rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/[0.08]"
                  animate={{
                    width: [120 + i * 80, 160 + i * 80, 120 + i * 80],
                    height: [120 + i * 80, 160 + i * 80, 120 + i * 80],
                    opacity: [0.4, 0.1, 0.4],
                  }}
                  transition={{ duration: 4, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right — Exploded view (LARGE) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-full">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[60%] h-[60%] bg-cyber-orange/[0.05] rounded-full blur-[80px]" />
              </div>

              <div style={{ animation: 'float 8s ease-in-out infinite' }}>
                <div className="relative w-full max-w-lg xl:max-w-xl mx-auto" style={{ maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)' }}>
                  <img
                    src="/images/earbud-exploded.png"
                    alt="AURORA Deconstructed View"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>


            </div>
          </motion.div>
        </div>


      </motion.div>
    </section>
  );
}
