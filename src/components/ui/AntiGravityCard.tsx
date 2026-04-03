import { Product } from "@/lib/data";

export default function AntiGravityCard({ product }: { product: Product }) {
  return (
    <div className="relative group rounded-2xl glass-panel p-5 flex flex-col gap-4 overflow-hidden neon-hover hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(14,165,233,0.3)] border border-white/5 hover:border-sky-500/50">
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10"></div>
      
      {/* Category Tag */}
      <div className="absolute top-4 right-4 z-10">
        <span className="bg-slate-900/80 backdrop-blur text-[10px] uppercase tracking-wider font-bold text-sky-400 px-3 py-1 rounded-full border border-sky-500/30">
          {product.category}
        </span>
      </div>

      <div className="relative w-full aspect-square bg-slate-900/50 rounded-xl overflow-hidden flex items-center justify-center border border-white/5">
        {/* Replace with actual next/image later */}
        <div className="w-16 h-16 opacity-20 group-hover:opacity-40 transition-opacity">
           <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path></svg>
        </div>
      </div>

      <div className="flex flex-col flex-1 gap-2 z-10">
        <h3 className="text-lg font-medium text-slate-100 group-hover:text-sky-300 transition-colors line-clamp-1">{product.name}</h3>
        <p className="text-xs text-slate-400 line-clamp-2 min-h-[32px]">{product.spec}</p>
        
        <div className="flex justify-between items-end mt-auto pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Price</span>
            <span className="font-mono-data text-xl text-emerald-400 font-bold drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]">
              ₹{product.price.toFixed(2)}
            </span>
          </div>
          
          <button className="bg-sky-500/20 hover:bg-sky-500/40 text-sky-300 border border-sky-500/50 rounded-full p-2.5 transition-all hover:scale-110 hover:shadow-[0_0_15px_rgba(14,165,233,0.5)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
