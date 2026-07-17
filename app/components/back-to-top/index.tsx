"use client";

import { TbArrowNarrowUp } from "react-icons/tb";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

export const BackToTop = () => {
  const [show, setShow] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleScroll = useCallback(() => {
    if (!show && window.scrollY > 500) setShow(true);
    if (show && window.scrollY <= 500) setShow(false);
  }, [show]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed right-6 bottom-6 z-40"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
        >
          <button
            onClick={scrollToTop}
            title="Voltar ao topo / Back to top"
            className="w-12 h-12 rounded-full bg-[var(--accent-primary)] text-black flex items-center justify-center shadow-[0_0_20px_var(--accent-glow)] hover:scale-110 transition-transform active:scale-95 font-bold cursor-pointer"
          >
            <TbArrowNarrowUp size={24} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
