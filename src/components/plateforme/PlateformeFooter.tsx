import React from "react";
import { motion } from "framer-motion";

const liensSociaux = [
  { nom: "GitHub", href: "#" },
  { nom: "LinkedIn", href: "#" },
  { nom: "Mastodon", href: "#" },
];

const PlateformeFooter: React.FC = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#06060a]">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0, 201, 255, 0.15), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-lg font-semibold text-white">Éditions TEI</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">
              Prototype visuel pour une plateforme d&apos;édition numérique collaborative
              connectée à NestJS, PostgreSQL et WebSockets.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/65">
              {["Fonctionnalités", "Temps réel", "Stack technique"].map((t) => (
                <li key={t}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 4, color: "#40E0D0" }}
                    className="inline-block transition-colors"
                  >
                    {t}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Légal
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/65">
              {["Mentions légales", "Politique de confidentialité", "CGU"].map((t) => (
                <li key={t}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 4, color: "#7B1FA2" }}
                    className="inline-block transition-colors"
                  >
                    {t}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-white/40">
              Réseaux
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {liensSociaux.map((s) => (
                <motion.a
                  key={s.nom}
                  href={s.href}
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-[#00C9FF]/50 hover:text-white"
                >
                  {s.nom}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row"
        >
          <p>© {new Date().getFullYear()} Démo frontend sans backend.</p>
          <p className="text-white/50">JWT · UUID · ISO 8601 · IIIF</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default PlateformeFooter;
