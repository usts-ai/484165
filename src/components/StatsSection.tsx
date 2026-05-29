import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { stats } from '../data/mockData';

function AnimatedNumber({ value, suffix, display }: { value: number; suffix: string; display?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));

  useEffect(() => {
    const controls = animate(motionVal, value, { duration: 2, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [motionVal, value]);

  useEffect(() => {
    const unsub = rounded.on('change', (v) => {
      if (ref.current) ref.current.textContent = display ?? `${v}${suffix}`;
    });
    return unsub;
  }, [rounded, suffix, display]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#E60023]/10 via-black to-[#FF6F00]/10 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 md:p-6"
            >
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                <AnimatedNumber value={s.value} suffix={s.suffix} display={s.display} />
              </p>
              <p className="text-gray-400 text-sm md:text-base">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
