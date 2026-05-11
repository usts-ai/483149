import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { presenceMock } from "../../data/plateformeMock";

const onglets = [
  { id: "edition", libelle: "Édition simultanée" },
  { id: "conflits", libelle: "Gestion des conflits" },
  { id: "notif", libelle: "Notifications" },
];

const RealtimeSection: React.FC = () => {
  const [actif, setActif] = useState(onglets[0].id);

  return (
    <section
      id="temps-reel"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/5 bg-[#06060a] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(0, 201, 255, 0.35), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-['Instrument_Serif',Georgia,serif] text-3xl text-white sm:text-4xl lg:text-5xl">
              Présence et flux WebSocket
            </h2>
            <p className="mt-4 text-base text-white/60 sm:text-lg">
              Visualisez comment Socket.io orchestre les curseurs, les verrous logiciels et les
              alertes utilisateur dans une démo purement frontale.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {onglets.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setActif(o.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    actif === o.id
                      ? "bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#0a0a0f] shadow-lg"
                      : "border border-white/10 bg-white/5 text-white/70 hover:border-white/20"
                  }`}
                >
                  {o.libelle}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={actif}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/65"
              >
                {actif === "edition" && (
                  <p>
                    Plusieurs contributeurs travaillent sur le même fragment TEI : les zones
                    actives se colorent selon l&apos;utilisateur, sans rechargement de page.
                  </p>
                )}
                {actif === "conflits" && (
                  <p>
                    Les divergences détectées s&apos;affichent comme des volets comparatifs : la
                    résolution reste ici illustrée, sans logique métier.
                  </p>
                )}
                {actif === "notif" && (
                  <p>
                    Toasts et bandeaux d&apos;état simulent les retours API et les codes erreur,
                    pour une interface toujours lisible.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#12121a] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Collaboration en équipe"
                className="h-48 w-full object-cover sm:h-56"
              />
              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                    Présence en direct (mock)
                  </p>
                  <span className="flex items-center gap-2 text-xs text-[#92FE9D]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#92FE9D] opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#92FE9D]" />
                    </span>
                    Connecté
                  </span>
                </div>
                {presenceMock.map((p, i) => (
                  <motion.div
                    key={p.initiales}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-black/30 p-3"
                  >
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: p.couleur }}
                    >
                      {p.initiales}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">{p.statut}</p>
                      <p className="text-xs text-white/45">Curseur synchronisé · démo</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RealtimeSection;
