"use client";

import { Toaster as ToasterProvider } from "react-hot-toast";

export const Toaster = () => {
  return (
    <ToasterProvider
      position="bottom-center"
      toastOptions={{
        success: {
          style: {
            background: "#0a192f",
            color: "#00f2fe",
            border: "1px solid #00f2fe",
            boxShadow: "0 0 20px rgba(0, 242, 254, 0.3)",
            fontFamily: "var(--font-plex-mono), monospace",
            fontWeight: "600",
            fontSize: "14px",
          },
          iconTheme: {
            primary: "#00f2fe",
            secondary: "#0a192f",
          },
        },
        error: {
          style: {
            background: "#0a192f",
            color: "#f87171",
            border: "1px solid #f87171",
            boxShadow: "0 0 20px rgba(248, 113, 113, 0.3)",
            fontFamily: "var(--font-plex-mono), monospace",
            fontWeight: "600",
            fontSize: "14px",
          },
          iconTheme: {
            primary: "#f87171",
            secondary: "#0a192f",
          },
        },
      }}
    />
  );
};
