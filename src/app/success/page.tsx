import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 font-mono pb-20">
      <div className="relative">
        <div className="absolute inset-0 bg-yellow-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
        <CheckCircle className="w-24 h-24 text-yellow-500 relative z-10" />
      </div>

      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-white">
          Order Success_
        </h1>
        <p className="text-zinc-500 tracking-widest uppercase">
          Your payment has been securely verified. Logistics are prepping your hardware.
        </p>
      </div>

      <div className="p-6 border border-dashed border-zinc-800 bg-[#050508] max-w-md w-full">
        <h3 className="text-yellow-500 text-sm font-bold uppercase tracking-widest mb-4 border-l-2 border-yellow-500 pl-3">
          Next Steps
        </h3>
        <ul className="text-zinc-400 text-sm space-y-2 list-disc list-inside">
          <li>Invoice dispatched to your email.</li>
          <li>Hardware picking sequence initiated.</li>
          <li>Tracking details will be transmitted within 24 hours.</li>
        </ul>
      </div>

      <Link href="/catalog">
        <button className="industrial-border bg-[#18181b] px-8 py-3 font-mono-data text-sm uppercase tracking-widest text-[#facc15] hover:bg-black transition-colors">
          Return to Catalog
        </button>
      </Link>
    </div>
  );
}
