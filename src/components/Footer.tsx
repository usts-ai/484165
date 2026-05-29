import { motion } from 'framer-motion';

const socials = [
  { name: 'LinkedIn', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'GitHub', href: '#' },
];

const footerLinks = [
  { title: 'Produit', links: ['Fonctionnalités', 'Workflow', 'Tarifs'] },
  { title: 'Ressources', links: ['Documentation', 'Blog SEO', 'Support'] },
  { title: 'Légal', links: ['Mentions légales', 'CGU', 'Confidentialité'] },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-black border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#E60023]/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF6F00]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4CAF50]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center text-white font-bold">
                PS
              </span>
              <span className="text-white font-bold text-xl">Dév PrestaShop</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              SEO programmatique et fiches produit générées par IA pour catalogues e-commerce à grande échelle.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#E60023] hover:bg-[#E60023]/10 transition-colors"
                  aria-label={s.name}
                >
                  <span className="text-xs font-bold">{s.name[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: '#E60023' }}
                      className="text-gray-400 text-sm hover:text-[#E60023] transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Dév PrestaShop. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm">
            Propulsé par PrestaShop · IA · SEO programmatique
          </p>
        </div>
      </div>
    </footer>
  );
}
