import React from "react";
import { motion } from "framer-motion";

const badges = [
  "React",
  "NestJS",
  "PostgreSQL",
  "Socket.io",
  "JWT",
  "Docker",
  "IIIF",
  "REST",
  "UUID",
  "ISO 8601",
];

const StackSection: React.FC = () => {
  return (
    <section
      id="stack"
      className="relative scroll-mt-24 border-t border-white/5 bg-[#0a0a0f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-['Instrument_Serif',Georgia,serif] text-3xl text-white sm:text-4xl">
            Stack technique recommandée
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/55 sm:text-base">
            Une frise animée pour relier le frontend React au backend NestJS et aux intégrations
            temps réel.
          </p>
        </motion.div>

        <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#12121a]/60 py-8">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10"
            aria-hidden
          />
          <motion.div
            className="flex gap-4 px-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            {[...badges, ...badges].map((b, i) => (
              <span
                key={`${b}-${i}`}
                className="shrink-0 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white/80"
              >
                {b}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
              alt="Développement et intégration"
              className="h-56 w-full object-cover sm:h-64"
            />
            <div className="bg-gradient-to-br from-[#007BFF]/20 to-[#12121a] p-6">
              <h3 className="text-lg font-semibold text-white">Intégration API</h3>
              <p className="mt-2 text-sm text-white/55">
                Endpoints RESTful clairs pour utilisateurs, contenus et révisions : la démo met
                l&apos;accent sur la cohérence visuelle des états de chargement.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#12121a]/80 p-6 sm:p-8"
          >
            <h3 className="text-lg font-semibold text-white">Données et conformité</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#40E0D0]" />
                Identifiants UUID et horodatage ISO 8601 en UTC pour tracer chaque révision.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#7B1FA2]" />
                IIIF pour la diffusion contrôlée des fac-similés numériques.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#92FE9D]" />
                Tests unitaires et fonctionnels présentés comme jalons qualité dans le parcours.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StackSection;
