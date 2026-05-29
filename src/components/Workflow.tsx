import { motion } from 'framer-motion';
import { workflowSteps } from '../data/mockData';

export default function Workflow() {
  return (
    <section id="workflow" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-[#4CAF50]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4CAF50] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            De la conception à la publication
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#4CAF50] -translate-y-1/2 opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="relative group"
              >
                <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.03] hover:border-[#E60023]/40 transition-all duration-300 h-full">
                  <span className="text-5xl font-black bg-gradient-to-br from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent opacity-80">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-4 mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
                {i < workflowSteps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-0.5 h-8 bg-gradient-to-b from-[#E60023] to-[#FF6F00]"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl overflow-hidden border border-white/10"
        >
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80"
            alt=""
            className="w-full h-48 sm:h-64 md:h-80 object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
