import { motion } from 'framer-motion';
import AnimatedChart from './AnimatedChart';
import SeoPreview from './SeoPreview';

export default function ResultsSection() {
  return (
    <section id="resultats" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E60023]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#E60023] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Performances
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Résultats SEO mesurables
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Suivi en temps réel de la qualité des fiches générées et de leur conformité aux standards Google.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.03]"
          >
            <h3 className="text-white font-semibold text-lg mb-6">Évolution du score SEO</h3>
            <AnimatedChart />
          </motion.div>

          <div className="space-y-6">
            <SeoPreview />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Fiches générées', val: '4 312', color: '#E60023' },
                { label: 'Temps moyen / fiche', val: '2,4 s', color: '#FF6F00' },
                { label: 'Unicité contenu', val: '99,8%', color: '#4CAF50' },
                { label: 'Pages indexées', val: '+340%', color: '#FFC0CB' },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  whileHover={{ scale: 1.03 }}
                  className="p-4 rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  <p className="text-2xl font-bold" style={{ color: card.color }}>
                    {card.val}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">{card.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-block p-8 sm:p-12 rounded-3xl border border-[#E60023]/30 bg-gradient-to-br from-[#E60023]/10 to-transparent max-w-3xl w-full">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Prêt à scaler votre catalogue PrestaShop ?
            </h3>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Rejoignez les e-commerçants qui automatisent leur SEO produit avec intelligence artificielle.
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 rounded-full bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-semibold text-lg shadow-xl shadow-[#E60023]/30"
            >
              Planifier un échange
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
