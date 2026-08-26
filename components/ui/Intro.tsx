"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Intro: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 300),
      setTimeout(() => setStage(2), 1400),
      setTimeout(() => setStage(3), 2200),
      setTimeout(() => setStage(4), 3000),
      setTimeout(() => setHidden(true), 3800),
      setTimeout(() => onDone?.(), 4400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Grid background */}
          <div className="absolute inset-0 hud-grid opacity-20" />

          {/* Expanding rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-[#00f0ff]/30"
              initial={{ width: 0, height: 0, opacity: 0.6 }}
              animate={
                stage >= 1
                  ? { width: 900, height: 900, opacity: 0 }
                  : { width: 0, height: 0, opacity: 0.6 }
              }
              transition={{ duration: 2.2, delay: i * 0.25, ease: "easeOut" }}
            />
          ))}

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Boot text lines */}
            <div className="font-mono text-[10px] sm:text-xs text-[#00f0ff]/70 space-y-1 h-20 text-center">
              {[
                { t: "> INITIALIZING AERA CORE...", s: 0 },
                { t: "> LOADING NEURAL MATRICES...", s: 1 },
                { t: "> CALIBRATING SPATIAL SENSORS...", s: 2 },
                { t: "> SYSTEM ONLINE.", s: 3 },
              ].map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={stage > line.s ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {line.t}
                </motion.p>
              ))}
            </div>

            {/* Logo reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, filter: "blur(12px)" }}
              animate={
                stage >= 2
                  ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                  : { opacity: 0, scale: 0.6, filter: "blur(12px)" }
              }
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="font-mono text-6xl sm:text-8xl font-black tracking-tighter text-white">
                AERA
                <motion.span
                  className="text-[#00f0ff]"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  .
                </motion.span>
              </span>
              {/* Underline sweep */}
              <motion.div
                className="absolute -bottom-2 left-0 h-[3px] bg-gradient-to-r from-[#00f0ff] via-[#00f0ff]/60 to-transparent"
                initial={{ width: 0 }}
                animate={stage >= 3 ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </motion.div>

            {/* Progress bar */}
            <div className="w-56 sm:w-72 h-[2px] bg-zinc-900 overflow-hidden">
              <motion.div
                className="h-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]"
                initial={{ width: "0%" }}
                animate={{ width: stage >= 4 ? "100%" : `${stage * 25}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={stage >= 4 ? { opacity: 1 } : {}}
              className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase"
            >
              ENGINEERING INTELLIGENCE
            </motion.span>
          </div>

          {/* Corner reticles */}
          {["┌", "┐", "└", "┘"].map((c, i) => (
            <span
              key={i}
              className="absolute text-[#00f0ff]/40 font-mono text-lg"
              style={{
                top: i < 2 ? 16 : undefined,
                bottom: i >= 2 ? 16 : undefined,
                left: i % 2 === 0 ? 16 : undefined,
                right: i % 2 === 1 ? 16 : undefined,
              }}
            >
              {c}
            </span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
