import { motion } from 'framer-motion';
import { seoPreview } from '../data/mockData';

export default function SeoPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="rounded-2xl border border-white/10 bg-[#111] overflow-hidden shadow-2xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-[#E60023]" />
        <span className="w-3 h-3 rounded-full bg-[#FF6F00]" />
        <span className="w-3 h-3 rounded-full bg-[#4CAF50]" />
        <span className="ml-3 text-xs text-gray-500 truncate flex-1">{seoPreview.url}</span>
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-[#4CAF50] text-xs mb-1">https://{seoPreview.url}</p>
        <h4 className="text-[#5B9BD5] text-base sm:text-lg font-medium mb-2 leading-snug hover:underline cursor-default">
          {seoPreview.title}
        </h4>
        <p className="text-gray-400 text-sm leading-relaxed">{seoPreview.meta}</p>
        <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="24" fill="none" stroke="#333" strokeWidth="4" />
                <motion.circle
                  cx="28"
                  cy="28"
                  r="24"
                  fill="none"
                  stroke="#4CAF50"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={150.8}
                  initial={{ strokeDashoffset: 150.8 }}
                  whileInView={{ strokeDashoffset: 150.8 * (1 - seoPreview.score / 100) }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                {seoPreview.score}
              </span>
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Score SEO</p>
              <p className="text-[#4CAF50] text-xs">Excellent</p>
            </div>
          </div>
          <div className="flex gap-2">
            {['Title', 'Meta', 'H1'].map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded text-xs bg-[#4CAF50]/20 text-[#4CAF50] border border-[#4CAF50]/30"
              >
                {tag} ✓
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
