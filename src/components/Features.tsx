import { motion } from 'framer-motion';
import { features } from '../data/mockData';
import FeatureIcon from './FeatureIcon';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Features() {
  return (
    <section id="fonctionnalites" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E60023]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-[#FF6F00] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Fonctionnalités
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Une architecture SEO{' '}
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              tout-en-un
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            De la génération de gabarits à la publication PrestaShop, chaque étape est automatisée et optimisée.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative p-8 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent hover:border-white/20 transition-colors overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at top, ${f.color}15, transparent 70%)` }}
              />
              <div className="relative">
                <FeatureIcon icon={f.icon} color={f.color} />
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-semibold text-lg">Catalogue massif maîtrisé</p>
              <p className="text-gray-300 text-sm mt-1">Import flexible, cache Redis, performances Varnish</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Gabarits dynamiques', pct: 100, color: '#E60023' },
              { label: 'Contenu IA unique', pct: 98, color: '#FF6F00' },
              { label: 'Balises SEO techniques', pct: 100, color: '#4CAF50' },
              { label: 'Mises à jour automatiques', pct: 95, color: '#FFC0CB' },
            ].map((bar, i) => (
              <motion.div
                key={bar.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">{bar.label}</span>
                  <span className="text-white font-semibold">{bar.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bar.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
