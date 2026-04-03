"use client";

import { useCartStore } from "@/store/cart-store";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { items, removeItem, getTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const total = getTotal();

  if (!mounted) return <div className="p-20 text-center font-mono text-yellow-500 uppercase tracking-widest">Loading System Cart...</div>;

  return (
    <div className="flex flex-col gap-12 w-full pt-8 font-mono pb-20">
      <div className="flex justify-between items-end border-b border-dashed border-zinc-700 pb-4">
        <div>
          <span className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 px-2 py-0.5 text-xs font-bold uppercase tracking-widest mb-4 inline-block">SECURE_CHANNEL</span>
          <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">
            System Cart_<span className="text-yellow-500 animate-pulse">|</span>
          </h1>
        </div>
        <span className="text-zinc-500 uppercase font-bold text-xs">Total Objects: {items.length}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items (Terminal style lines) */}
        <div className="flex-1 flex flex-col gap-0 border border-dashed border-zinc-800 bg-black">
          {/* Header row */}
          <div className="flex bg-zinc-900 border-b border-zinc-800 p-4 text-zinc-400 text-xs uppercase font-bold tracking-widest">
            <div className="w-16">Preview</div>
            <div className="flex-1 px-4">Component_ID</div>
            <div className="w-24 text-right">Price</div>
          </div>
          
          {items.length === 0 && (
            <div className="p-8 text-center text-zinc-500 text-xs uppercase tracking-widest">
              Cart is currently empty.
            </div>
          )}
          
          {items.map(({ product, quantity }, index) => (
             <div key={product.id} className={`w-full p-4 flex items-center group transition-colors hover:bg-zinc-950 ${index !== items.length - 1 ? 'border-b border-dashed border-zinc-800' : ''}`}>
               <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-yellow-500 transition-colors">
                  <svg className="w-6 h-6 text-zinc-600 group-hover:text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
               </div>
               
               <div className="flex-1 px-4">
                 <span className="text-[10px] text-yellow-500/80 tracking-widest uppercase mb-1 block">ID: {product.id.substring(0, 12)}</span>
                 <h3 className="text-sm font-bold text-white uppercase group-hover:text-yellow-400 transition-colors">{product.name}</h3>
                 <span className="text-zinc-600 text-[10px] uppercase font-bold mt-1 block">Units_Allocated: {quantity}</span>
               </div>
               
               <div className="flex flex-col items-end w-24 gap-2">
                 <span className="font-bold text-sm text-yellow-500">₹{(product.price * quantity).toFixed(2)}</span>
                 <button 
                  onClick={() => removeItem(product.id)}
                  className="text-[10px] text-red-500 hover:text-red-400 uppercase tracking-widest border border-transparent hover:border-red-500/30 px-1 py-0.5"
                 >
                   X_Remove
                 </button>
               </div>
             </div>
          ))}
        </div>

        {/* Checkout Summary */}
        <div className="w-full lg:w-96">
          <div className="sticky top-24 border border-dashed border-yellow-500 bg-black p-8 flex flex-col gap-6 relative shadow-[0_0_30px_rgba(234,179,8,0.05)]">
            {/* Caution tape top border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#facc15_10px,#facc15_20px)]"></div>
            
            <h3 className="text-sm font-bold text-yellow-500 uppercase tracking-widest border-b border-dashed border-zinc-800 pb-4">Order_Manifest</h3>
            
            <div className="flex flex-col gap-4 text-zinc-400 text-xs uppercase tracking-wider">
              <div className="flex justify-between">
                <span>Subtotal_RAW</span>
                <span className="font-bold text-white">₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping_Logic</span>
                <span className="font-bold text-white">Pending...</span>
              </div>
              <div className="flex justify-between text-yellow-500/80">
                <span>GST_Calculated (18%)</span>
                <span className="font-bold text-yellow-500">₹{(total * 0.18).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end border-t border-dashed border-zinc-800 pt-6 mt-2 relative">
              <span className="text-zinc-500 tracking-widest uppercase text-xs font-bold">Total_Net</span>
              <span className="text-2xl font-bold text-yellow-500 tracking-tighter bg-yellow-500/10 px-2 py-1 border border-yellow-500/20">
                ₹{(total * 1.18).toFixed(2)}
              </span>
            </div>
            
            <button className="w-full py-4 mt-6 bg-yellow-500 hover:bg-white text-black font-bold tracking-widest uppercase text-sm transition-colors flex items-center justify-center gap-2 group border border-transparent hover:border-black">
              EXECUTE CHECKOUT
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
