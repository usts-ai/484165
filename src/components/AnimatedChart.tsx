import { motion } from 'framer-motion';
import { chartData } from '../data/mockData';

const max = Math.max(...chartData.map((d) => d.score));

export default function AnimatedChart() {
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 sm:h-56 px-2">
        {chartData.map((d, i) => {
          const heightPct = (d.score / max) * 100;
          return (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="text-xs sm:text-sm font-bold text-[#4CAF50]"
              >
                {d.score}
              </motion.span>
              <div className="w-full flex-1 flex items-end justify-center">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${heightPct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.05 }}
                  className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-[#4CAF50] to-[#4CAF50]/50 relative group cursor-default"
                  style={{ minHeight: 8 }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-xs px-2 py-1 rounded whitespace-nowrap">
                    Score {d.score}
                  </div>
                </motion.div>
              </div>
              <span className="text-xs text-gray-500">{d.month}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-6 text-xs text-gray-500">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#4CAF50]" />
          Score SEO moyen
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#E60023]" />
          Objectif : 95+
        </span>
      </div>
    </div>
  );
}
