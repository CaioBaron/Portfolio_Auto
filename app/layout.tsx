import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "./components/header";
import { ReactNode } from "react";
import { ContactForm } from "./components/contact-form";
import { Footer } from "./components/footer";
import { Toaster } from "./components/toaster";
import { BackToTop } from "./components/back-to-top";
import { ThemeLangProvider } from "./components/theme-lang-provider";
import { MouseGlow } from "./components/mouse-glow";

export const metadata = {
  title: {
    default: "Home",
    template: "%s | CB Dev",
  },
  icons: [
    {
      url: "/favicon.jpg",
    },
  ],
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${plexMono.variable} theme-midnight`}
    >
      <body className="min-h-screen relative overflow-x-hidden selection:bg-cyan-500 selection:text-black">
        <ThemeLangProvider>
          <MouseGlow />
          <Toaster />
          <BackToTop />
          <Header />
          <main className="relative z-10">{children}</main>
          <ContactForm />
          <Footer />
        </ThemeLangProvider>
      </body>
    </html>
  );
}
