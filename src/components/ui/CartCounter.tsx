"use client";

import { useCartStore } from "@/store/cart-store";
import { useEffect, useState } from "react";

export default function CartCounter() {
  const [mounted, setMounted] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());
  const openCart = useCartStore((state) => state.openCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button 
      onClick={openCart}
      className="industrial-border bg-[#18181b] px-4 py-2 font-mono-data text-xs uppercase tracking-widest text-[#facc15] hover:bg-black transition-colors"
    >
      System Cart [{mounted ? itemCount : 0}]
    </button>
  );
}
