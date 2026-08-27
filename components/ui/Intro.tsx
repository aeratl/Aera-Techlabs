"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const Intro: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 2600);
    const t2 = setTimeout(() => onDone?.(), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-4"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {/* Logo image with travelling light shine */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl"
          >
            <Image
              src="/aera_logo.jpeg"
              alt="Aera TechLabs"
              width={128}
              height={128}
              className="w-32 h-32 object-contain rounded-2xl"
              priority
            />
            {/* Travelling light sweep — starts after logo fades in */}
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.55) 50%, transparent 70%)",
              }}
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{
                duration: 0.9,
                delay: 0.7,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Company name */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="font-fraunces text-2xl sm:text-3xl font-semibold text-white tracking-tight"
          >
            Aera TechLabs
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
            className="font-inter text-sm text-stone-400 tracking-wide"
          >
            Building What&apos;s Next.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
