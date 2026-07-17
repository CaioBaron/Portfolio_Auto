"use client";

import React, { useEffect, useState } from "react";

export const MouseGlow = () => {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [visible]);

  return (
    <div
      className={`fixed pointer-events-none z-0 transition-opacity duration-500 ease-out ${
        visible ? "opacity-70 sm:opacity-90" : "opacity-0"
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="w-[350px] h-[350px] sm:w-[550px] sm:h-[550px] rounded-full blur-[110px] bg-gradient-to-tr from-[var(--accent-primary)]/25 via-[var(--accent-secondary)]/15 to-transparent transition-all duration-300" />
    </div>
  );
};
