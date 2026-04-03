import prisma from "@/lib/prisma";
import ProductCard from "@/components/ui/ProductCard";
import { Product } from "@prisma/client";

export default async function Home() {
  const products = await prisma.product.findMany({ take: 8 });
  return (
    <div className="flex flex-col gap-16 pb-24">
      
      {/* Hero Section */}
      <section className="border-l-4 border-[#facc15] pl-6 md:pl-10 py-4 max-w-3xl mt-8">
        <div className="inline-block px-2 py-1 bg-[#27272a] text-[#facc15] font-mono-data text-xs uppercase tracking-widest mb-4">
          SYSTEM_VERSION: 1.0.0
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          BUILD THE <br/>
          <span className="text-[#a1a1aa]">MACHINE.</span>
        </h1>
        <p className="font-mono-data text-sm text-[#71717a] max-w-xl leading-relaxed uppercase tracking-wider">
          Precision components for embedded systems, automation, and robotics. 
          Tested tolerances. Ready for deployment.
        </p>
      </section>

      {/* Featured Projects Banner (1-Click cart functionality preview) */}
      <section className="industrial-border bg-[#18181b] p-8 md:p-12 relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 opacity-5 blur-sm pointer-events-none transform group-hover:scale-105 transition-transform duration-700">
          <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="0.5"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-mono-data text-[#facc15] text-sm uppercase tracking-widest mb-2">Deploy Blueprint</h2>
          <h3 className="text-3xl font-bold text-white mb-4">Autonomous Rover Kit</h3>
          <p className="text-[#a1a1aa] mb-8 font-mono-data text-xs leading-relaxed uppercase">
            Includes everything required to build a line-following, obstacle-avoiding rover.
            Arduino Uno R3 + L298N Driver + HC-SR04 + 2x DC Gear Motors + Breadboard.
          </p>
          <button className="bg-transparent border border-[#facc15] text-[#facc15] hover:bg-[#facc15] hover:text-black transition-colors font-mono-data text-sm uppercase px-8 py-3 tracking-widest font-bold">
            Execute 1-Click Deploy [CART]
          </button>
        </div>
      </section>

      {/* Component Index */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <h2 className="font-mono-data text-xl uppercase tracking-widest font-bold">Component_Index</h2>
          <div className="flex-1 h-px bg-[#27272a]"></div>
          <span className="font-mono-data text-xs text-[#71717a]">[ {products.length} ITEMS ]</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
}
