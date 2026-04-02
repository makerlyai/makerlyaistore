"use client";

import Image from "next/image";
import { Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="industrial-border bg-[#09090b] flex flex-col group relative overflow-hidden h-full">
      {/* Schematic corners overlay */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#facc15] opacity-50 z-10 m-1" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#facc15] opacity-50 z-10 m-1" />
      
      {/* Image container */}
      <div className="w-full aspect-[4/3] bg-black relative border-b border-[#27272a] p-4 flex items-center justify-center overflow-hidden">
        {/* Striped overlay pattern to feel like an engineer mat */}
        <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fff_10px,#fff_20px)] mix-blend-overlay"></div>
        <div className="relative w-full h-full transform transition-transform duration-500 group-hover:scale-110">
          <Image 
            src={product.image} 
            alt={product.name} 
            fill 
            className="object-contain filter saturate-50 group-hover:saturate-100 transition-all mix-blend-screen"
          />
        </div>
        {/* Category tag */}
        <span className="absolute top-2 right-2 bg-[#27272a] text-[#a1a1aa] font-mono-data text-[10px] px-2 py-1 uppercase tracking-widest border border-[#3f3f46]">
          {product.category}
        </span>
      </div>

      {/* Info Section */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-4 relative z-10">
        <div>
          <h3 className="font-bold text-lg text-white leading-tight mb-1">{product.name}</h3>
          <p className="font-mono-data text-xs text-[#a1a1aa] uppercase tracking-wider">{product.spec}</p>
        </div>
        
        <div className="flex items-end justify-between mt-auto">
          <div className="flex flex-col">
            <span className="font-mono-data text-[10px] text-[#71717a] uppercase mb-0.5">Unit Price</span>
            <span className="font-mono-data text-[#facc15] font-bold text-xl">${product.price.toFixed(2)}</span>
          </div>
          
          <button className="h-10 px-4 bg-[#facc15] text-black font-bold font-mono-data text-xs hover:bg-white hover:text-black transition-colors uppercase tracking-widest flex items-center gap-2">
            <span>Add_</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
