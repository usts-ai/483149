import React from "react";
import { motion } from "framer-motion";

const cartes = [
  {
    titre: "Authentification et rôles",
    texte:
      "Inscription, connexion et permissions fines avec jetons JWT pour sécuriser chaque action.",
    accent: "from-[#007BFF]/30 to-transparent",
  },
  {
    titre: "Gestion de contenu",
    texte:
      "Création, révision et publication hiérarchique avec suivi clair des changements sur vos TEI.",
    accent: "from-[#7B1FA2]/30 to-transparent",
  },
  {
    titre: "Collaboration temps réel",
    texte:
      "Édition simultanée et résolution de conflits via WebSockets pour une présence vivante.",
    accent: "from-[#40E0D0]/30 to-transparent",
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section
      id="fonctionnalites"
      className="relative scroll-mt-24 border-t border-white/5 bg-[#0a0a0f] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <h2 className="font-['Instrument_Serif',Georgia,serif] text-3xl text-white sm:text-4xl lg:text-5xl">
            Trois piliers pour vos équipes éditoriales
          </h2>
          <p className="mt-4 text-base text-white/60 sm:text-lg">
            Des cartes animées pour matérialiser les modules NestJS et PostgreSQL sans alourdir
            l&apos;interface.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cartes.map((c, i) => (
            <motion.article
              key={c.titre}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#12121a]/90 p-6 shadow-xl"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${c.accent} blur-2xl transition-opacity group-hover:opacity-100`}
              />
              <div className="relative">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#92FE9D]/90">
                  Module {i + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">{c.titre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{c.texte}</p>
                <div className="mt-6 h-px w-0 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] transition-all duration-300 group-hover:w-full" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
