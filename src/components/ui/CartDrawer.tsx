"use client";

import { useCartStore } from "@/store/cart-store";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import Image from "next/image";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();

  const handleCheckout = async () => {
    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(item => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const order = await res.json();
      if (!res.ok) throw new Error(order.error);

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Makerly Robotics",
        description: "Hardware Order",
        order_id: order.orderId,
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            clearCart();
            closeCart();
            window.location.href = "/success";
          }
        },
        theme: { color: "#eab308" },
      };

      const razorpayInstance = new (window as any).Razorpay(options);
      razorpayInstance.open();
    } catch (error) {
      console.error(error);
      alert("Failed to initiate secure checkout process.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#050508] border-l border-zinc-800 border-dashed z-50 flex flex-col font-mono"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-800 border-dashed">
              <div className="flex items-center gap-3">
                <ShoppingCart className="text-yellow-500 w-5 h-5" />
                <h2 className="text-xl font-bold uppercase tracking-widest text-white">Cart_</h2>
              </div>
              <button 
                onClick={closeCart}
                className="text-zinc-500 hover:text-yellow-500 transition-colors p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 scrollbar-thin scrollbar-thumb-zinc-800">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-zinc-600 gap-4">
                  <div className="w-16 h-16 border border-zinc-800 border-dashed flex items-center justify-center rotate-45">
                    <ShoppingCart className="-rotate-45 w-6 h-6 opacity-30" />
                  </div>
                  <p className="uppercase tracking-widest text-sm text-center">Equipment rack is empty.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className="flex gap-4 border border-zinc-800 border-dashed p-3 bg-black">
                    <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 border-dashed relative shrink-0">
                      <Image 
                        src="/images/robotics_sensor.png"
                        alt={item.product.name}
                        fill
                        className="object-cover opacity-60 grayscale"
                      />
                    </div>
                    
                    <div className="flex flex-col flex-1 justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-white uppercase line-clamp-1">{item.product.name}</h3>
                        <button 
                          onClick={() => removeItem(item.product.id)}
                          className="text-zinc-600 hover:text-red-500 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="text-yellow-500 font-bold tracking-tighter">
                        ₹{item.product.price.toFixed(2)}
                      </div>
                      
                      <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-800 w-fit">
                        <button 
                          onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-1 text-zinc-500 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-zinc-500 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-zinc-800 border-dashed p-6 bg-black z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-zinc-500 uppercase tracking-widest text-sm">Total_</span>
                  <span className="text-3xl font-bold text-yellow-500 tracking-tighter">₹{getTotal().toFixed(2)}</span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold uppercase tracking-widest py-4 transition-all hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] relative overflow-hidden group"
                >
                  <span className="relative z-10">Initiate Checkout</span>
                  <div className="absolute inset-0 bg-yellow-300 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </button>
              </div>
            )}
            
            {/* Edge accent */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[linear-gradient(to_bottom,transparent,rgba(234,179,8,0.5),transparent)] opacity-50"></div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
