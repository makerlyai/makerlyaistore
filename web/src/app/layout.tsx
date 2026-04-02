import type { Metadata } from "next";
import { Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "ustrobotix.store // Hardware Core",
  description: "Next-gen components for robotics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${spaceMono.variable} antialiased min-h-screen flex flex-col`}
      >
        {/* Top visual navigation anchor */}
        <header className="w-full border-b border-[#27272a] bg-[#09090b]/90 backdrop-blur-md z-50 sticky top-0 px-6 py-4 flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <span className="font-mono-data text-[#facc15] font-bold text-xl uppercase tracking-widest">
              USTR
            </span>
            <div className="h-6 w-px bg-[#27272a]"></div>
            <nav className="flex gap-6">
              <a href="/" className="font-mono-data text-xs uppercase text-gray-400 hover:text-white transition-colors tracking-widest">Warehouse</a>
              <a href="/catalog" className="font-mono-data text-xs uppercase text-gray-400 hover:text-white transition-colors tracking-widest">Catalog</a>
              <a href="/projects" className="font-mono-data text-xs uppercase text-gray-400 hover:text-white transition-colors tracking-widest">Blueprints</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="industrial-border bg-[#18181b] px-4 py-2 font-mono-data text-xs uppercase tracking-widest text-[#facc15]">
              System Cart [0]
            </button>
          </div>
        </header>
        
        <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-12 relative">
          {children}
        </main>
      </body>
    </html>
  );
}
