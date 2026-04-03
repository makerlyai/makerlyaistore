"use client";

import { Product } from "@prisma/client";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore(state => state.addItem);
  return (
    <div className="relative group border border-dashed border-zinc-800 p-4 flex flex-col gap-4 font-mono focus-within:ring-2 focus-within:ring-yellow-500 bg-black transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_15px_rgba(234,179,8,0.2)]">
      
      {/* Category Tag */}
      <div className="absolute top-2 right-2 z-20">
        <span className="bg-zinc-950 text-[10px] uppercase tracking-widest font-bold text-yellow-500 px-2 py-1 border border-zinc-800 border-dashed backdrop-blur-md group-hover:bg-yellow-500 group-hover:text-black transition-colors duration-300">
          {product.category}
        </span>
      </div>

      <div className="relative w-full aspect-square bg-zinc-950 flex items-center justify-center border border-zinc-800 border-dashed overflow-hidden group-hover:border-yellow-500/50 transition-colors duration-500 z-10">
        <Image
          src="/images/robotics_sensor.png"
          alt={product.name}
          width={400}
          height={400}
          className="object-cover w-full h-full grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-in-out"
        />
        {/* Scanline overlay for that raw industrial hardware feel */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none mix-blend-overlay"></div>
      </div>

      <div className="flex flex-col flex-1 gap-2 z-10 pt-2">
        <h3 className="text-sm font-bold text-zinc-100 group-hover:text-yellow-400 transition-colors uppercase truncate" title={product.name}>
          {product.name}
        </h3>
        <p className="text-xs text-zinc-500 line-clamp-2 min-h-[32px] group-hover:text-zinc-400 transition-colors">{product.spec}</p>
        
        <div className="flex justify-between items-end mt-auto pt-4 border-t border-dashed border-zinc-800 group-hover:border-yellow-500/30 transition-colors">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-600 uppercase tracking-widest group-hover:text-yellow-500/50 transition-colors">Price_</span>
            <span className="text-lg text-yellow-500 font-bold tracking-tight">
              ₹{product.price.toFixed(2)}
            </span>
          </div>
          
          <button 
            onClick={(e) => {
              e.preventDefault(); // In case it's inside a link
              addItem(product);
            }}
            className="relative overflow-hidden bg-zinc-900 hover:bg-yellow-500 text-yellow-500 hover:text-black border-dashed border-zinc-700 border px-4 py-1.5 transition-all duration-300 uppercase text-xs font-bold tracking-widest group/btn"
          >
            <span className="relative z-10 font-bold group-hover/btn:tracking-widest transition-all">ADD_</span>
            {/* Button sweep animation */}
            <div className="absolute inset-0 bg-yellow-400 transform -translate-x-[110%] group-hover/btn:translate-x-0 transition-transform duration-300 z-0 ease-in-out"></div>
          </button>
        </div>
      </div>
    </div>
  );
}
