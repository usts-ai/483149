import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems } from "../../data/plateformeMock";

const PlateformeHeader: React.FC = () => {
  const [ouvert, setOuvert] = useState(false);
  const [survol, setSurvol] = useState<string | null>(null);

  const aller = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOuvert(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => aller("accueil")}
          className="group flex items-center gap-2 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] text-sm font-bold text-[#0a0a0f] shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-105">
            TEI
          </span>
          <span className="hidden font-semibold tracking-tight text-white sm:block">
            Éditions collaboratives
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => setSurvol(item.id)}
              onMouseLeave={() => setSurvol(null)}
            >
              <button
                type="button"
                onClick={() => aller(item.id)}
                className="relative px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {item.libelle}
                <motion.span
                  className="absolute bottom-0 left-3 right-3 h-px origin-left bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: survol === item.id ? 1 : 0 }}
                  transition={{ duration: 0.25 }}
                />
              </button>
              <AnimatePresence>
                {survol === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute left-1/2 top-full z-40 mt-2 w-48 -translate-x-1/2 rounded-xl border border-white/10 bg-[#12121a]/95 p-3 text-xs text-white/60 shadow-2xl backdrop-blur-md"
                  >
                    <p className="font-medium text-white/90">Section {item.libelle}</p>
                    <p className="mt-1 leading-relaxed">
                      Navigation fluide vers le contenu dédié.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => aller("fonctionnalites")}
            className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 shadow-inner transition-colors hover:border-[#40E0D0]/50 hover:bg-white/10 sm:inline-flex"
          >
            Découvrir
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setOuvert((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            aria-expanded={ouvert}
            aria-label="Menu"
          >
            <span className="flex flex-col gap-1.5">
              <motion.span
                animate={ouvert ? { rotate: 45, y: 6 } : {}}
                className="block h-0.5 w-5 rounded-full bg-white"
              />
              <motion.span
                animate={ouvert ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-5 rounded-full bg-white"
              />
              <motion.span
                animate={ouvert ? { rotate: -45, y: -6 } : {}}
                className="block h-0.5 w-5 rounded-full bg-white"
              />
            </span>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {ouvert && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a0a0f]/95 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {menuItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => aller(item.id)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-white/85 hover:bg-white/5"
                >
                  {item.libelle}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default PlateformeHeader;
