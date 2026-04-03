import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = await prisma.product.findUnique({ where: { id: resolvedParams.id } });

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col md:flex-row gap-12 w-full pt-8 pb-20 font-mono">
      {/* Product Image Gallery with Scanning Animation */}
      <div className="flex-1 w-full max-w-2xl relative group cursor-crosshair">
        {/* Scanning laser line animation */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-yellow-500 shadow-[0_0_15px_#facc15] opacity-50 z-20 group-hover:animate-[scan_3s_ease-in-out_infinite] hidden group-hover:block pointer-events-none"></div>

        <div className="relative w-full aspect-square bg-[#09090b] flex items-center justify-center border border-dashed border-zinc-700 overflow-hidden group-hover:border-yellow-500 transition-colors">
           <Image
            src="/images/robotics_sensor.png"
            alt={product.name}
            width={800}
            height={800}
            className="object-cover w-full h-full opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
           />
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-30 pointer-events-none mix-blend-overlay z-10"></div>
           
           {/* Crosshair corners */}
           <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-yellow-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-yellow-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-yellow-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-yellow-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
        </div>
      </div>

      {/* Product Details - Industrial Terminal style */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="border border-dashed border-zinc-800 p-8 bg-[#050508] relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-zinc-800"></div>

          <span className="inline-block px-2 py-1 bg-zinc-900 border border-zinc-800 text-yellow-500 font-mono text-xs uppercase tracking-widest mb-6">
            TAG // {product.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tighter leading-tight mb-2">
            {product.name}
          </h1>
          <p className="text-zinc-600 font-mono text-xs uppercase mb-8">UID: {product.id}</p>

          <div className="py-6 border-y border-dashed border-zinc-800 mb-8 bg-black/50">
            <div className="flex items-end gap-4">
              <span className="text-5xl font-bold text-yellow-500 tracking-tighter">
                ₹{product.price.toFixed(2)}
              </span>
              <span className="text-zinc-500 text-sm mb-2 uppercase tracking-widest font-mono font-bold">INR</span>
            </div>
            <p className="text-xs text-zinc-600 mt-2 uppercase tracking-wider">Prices include GST / Shipping computed at checkout_</p>
          </div>

          <div className="mb-10">
            <h3 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-4 border-l-2 border-yellow-500 pl-3">Specifications_</h3>
            <p className="text-zinc-400 font-mono text-sm leading-relaxed whitespace-pre-wrap selection:bg-yellow-500 selection:text-black">
              {product.spec || "Standard precision component. Verified tolerance for prototyping and engineering deployments."}
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-6 bg-black border border-dashed border-zinc-700 px-6 py-4 justify-between min-w-32 hover:border-yellow-500 transition-colors">
              <button className="text-zinc-500 hover:text-yellow-500 font-bold">-</button>
              <span className="font-bold text-white text-lg">1</span>
              <button className="text-zinc-500 hover:text-yellow-500 font-bold">+</button>
            </div>
            <button className="flex-1 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold uppercase tracking-widest text-sm transition-all hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] flex items-center justify-center gap-3">
              <span>Execute Order // ADD TO CART</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </div>
        </div>

        {/* AI Recommendations - Terminal block */}
        <div className="p-6 border border-zinc-800 bg-zinc-950 mt-auto flex items-start gap-4 shadow-inner relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-2 opacity-10">
             <span className="text-8xl font-black italic text-zinc-500">AI</span>
           </div>
           <div className="w-8 h-8 bg-yellow-500 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(234,179,8,0.5)] z-10">
             <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
           </div>
           <div className="z-10">
             <h4 className="text-xs font-bold text-yellow-500 mb-2 tracking-widest uppercase">Makerly AI Diagnostic</h4>
             <p className="text-xs text-zinc-400 leading-relaxed font-mono">
               Based on <span className="text-white">{product.name}</span>, deploy the standard starter bundle (breadcrumbs, jumpers) to ensure no interruption during assembly.
             </p>
           </div>
        </div>
      </div>

    </div>
  );
}
