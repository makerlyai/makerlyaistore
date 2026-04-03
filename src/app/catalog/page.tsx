import ProductCard from "@/components/ui/ProductCard";
import prisma from "@/lib/prisma";
import { Product } from "@prisma/client";

export default async function Catalog() {
  const products = await prisma.product.findMany();
  return (
    <div className="flex flex-col gap-12 w-full pb-20">
      
      {/* Header section with glitch effect concept */}
      <div className="flex flex-col md:flex-row justify-between items-end pb-8 border-b border-dashed border-zinc-700 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(250,204,21,0.05)_50%,transparent_100%)] -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-[2s] pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-block px-2 py-1 bg-yellow-500/10 text-yellow-500 font-mono text-xs uppercase tracking-widest mb-4 border border-yellow-500/30">
            INDEX // FULL_CATALOG
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 uppercase tracking-tight">
            Component <span className="text-yellow-500">Marketplace</span>
          </h1>
          <p className="text-zinc-500 font-mono text-sm uppercase">Total entries identified: {products.length}. Filtering active.</p>
        </div>
        
        <div className="flex gap-4 mt-8 md:mt-0 relative z-10">
          <select className="bg-black border border-dashed border-zinc-700 rounded-none px-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-yellow-500 uppercase font-mono tracking-widest appearance-none hover:border-zinc-500 transition-colors w-48 font-bold">
            <option>All Systems</option>
            <option>Sensors</option>
            <option>Boards</option>
            <option>Actuators</option>
            <option>Accessories</option>
          </select>
          <select className="bg-black border border-dashed border-zinc-700 rounded-none px-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-yellow-500 uppercase font-mono tracking-widest appearance-none hover:border-zinc-500 transition-colors font-bold">
            <option>Sort_Ascending</option>
            <option>Sort_Price_High</option>
            <option>Sort_Price_Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 relative">
        {/* Architectural backdrop grid lines */}
        <div className="absolute inset-2 -z-10 opacity-20 pointer-events-none flex justify-around">
           <div className="h-full border-r border-dashed border-yellow-500/30 w-1"></div>
           <div className="h-full border-r border-dashed border-yellow-500/30 w-1 hidden md:block"></div>
           <div className="h-full border-r border-dashed border-yellow-500/30 w-1 hidden lg:block"></div>
        </div>

        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
