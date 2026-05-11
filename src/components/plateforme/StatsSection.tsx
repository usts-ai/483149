import React from "react";
import { motion } from "framer-motion";
import { revisionTimeline, statsSeries } from "../../data/plateformeMock";

const StatsSection: React.FC = () => {
  const maxRev = Math.max(...revisionTimeline.map((d) => d.revues));

  return (
    <section
      id="statistiques"
      className="relative scroll-mt-24 border-t border-white/5 bg-[#06060a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <h2 className="font-['Instrument_Serif',Georgia,serif] text-3xl text-white sm:text-4xl lg:text-5xl">
            Indicateurs éditoriaux animés
          </h2>
          <p className="mt-4 text-base text-white/60">
            Graphiques décoratifs pour suggérer le tableau de bord administration : volumes de
            révisions, fusions et adoption collaborative.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-[#12121a]/90 p-6 lg:col-span-3"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Volume mensuel de révisions
            </p>
            <div className="mt-6 flex h-52 items-end gap-1.5 sm:h-60 sm:gap-2">
              {revisionTimeline.map((d, i) => {
                const hauteur = Math.round((d.revues / maxRev) * 208);
                return (
                  <div
                    key={d.mois}
                    className="flex h-full min-h-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <motion.div
                      className="w-full max-w-[2.75rem] rounded-t-lg bg-gradient-to-t from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] sm:max-w-none"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${hauteur}px` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className="text-[10px] font-medium text-white/45 sm:text-xs">{d.mois}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/50">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#007BFF]" />
                Révisions ouvertes
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#92FE9D]" />
                Fusions validées
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4 lg:col-span-2"
          >
            {statsSeries.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i }}
                className="rounded-2xl border border-white/10 bg-[#12121a]/80 p-4"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-white/85">{s.label}</span>
                  <span className="text-white/50">{s.value}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: s.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-[#007BFF]/15 via-[#12121a] to-[#7B1FA2]/15 p-8 text-center sm:p-10"
        >
          <p className="font-['Instrument_Serif',Georgia,serif] text-2xl text-white sm:text-3xl">
            Prêt pour l&apos;API NestJS et les WebSockets
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/55">
            Ce prototype met en scène l&apos;ambition produit : une expérience premium pour les
            équipes qui structurent le patrimoine écrit au format TEI.
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-8 rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#0a0a0f]"
          >
            Retour en haut de page
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
