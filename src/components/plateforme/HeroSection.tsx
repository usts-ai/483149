import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const titreMots = ["Édition", "numérique", "collaborative", "TEI"];

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.15]);

  return (
    <section
      ref={ref}
      id="accueil"
      className="relative min-h-[100svh] overflow-hidden pt-24"
    >
      <motion.div style={{ y: yBg }} className="absolute inset-0 -z-10 scale-110">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=2400&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/88 via-[#0a0a0f]/75 to-[#0a0a0f]" />
        <div
          className="absolute inset-0 mix-blend-soft-light opacity-70"
          style={{
            background:
              "linear-gradient(120deg, rgba(0, 123, 255, 0.35), rgba(123, 31, 162, 0.25), rgba(64, 224, 208, 0.2))",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: yContent, opacity }}
        className="mx-auto flex max-w-7xl flex-col justify-center gap-10 px-4 pb-20 sm:px-6 lg:min-h-[calc(100svh-4rem)] lg:flex-row lg:items-center lg:gap-16 lg:px-8"
      >
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-[#40E0D0]"
          >
            API · WebSocket · PostgreSQL
          </motion.p>
          <h1 className="font-['Instrument_Serif',Georgia,serif] text-4xl font-normal leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {titreMots.map((mot, i) => (
              <motion.span
                key={mot}
                initial={{ opacity: 0, y: 28, rotateX: -12 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: 0.15 + i * 0.08,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-3 inline-block"
              >
                {mot}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            Une expérience immersive pour présenter la finalisation de votre plateforme :
            manuscrits structurés, révisions fines et présence en temps réel via Socket.io.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document
                  .getElementById("fonctionnalites")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-6 py-3 text-sm font-semibold text-[#0a0a0f] shadow-lg shadow-cyan-500/25"
            >
              Explorer les modules
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document.getElementById("temps-reel")?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
            >
              Voir le temps réel
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateY: -8 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-1"
          style={{ perspective: "1200px" }}
        >
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#12121a]/80 shadow-2xl shadow-[#7B1FA2]/20 sm:mx-auto lg:mx-0 lg:max-w-none">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80"
              alt="Manuscrit et savoir partagé"
              className="h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-6 left-4 right-4 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-md sm:left-6 sm:right-6"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-[#92FE9D]">
                File d&apos;attente de révisions
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0]"
                  initial={{ width: "12%" }}
                  animate={{ width: ["28%", "72%", "45%", "88%", "52%"] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <p className="mt-2 text-xs text-white/55">
                Synchronisation mockée · aucune donnée réelle
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-10 w-6 rounded-full border-2 border-white/25">
          <motion.div
            className="mx-auto mt-2 h-2 w-1 rounded-full bg-white/50"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
