"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import { useCartStore } from "@/store/cart-store";
import { Mic, MicOff } from "lucide-react";

const SpeechRecognition = typeof window !== "undefined" && ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

export default function GroqAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const addItemToCart = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  const { messages, input, handleInputChange, handleSubmit, setInput } = useChat({
    api: "/api/chat",
  });

  // Automatically scroll to the bottom of the chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Monitor messages for tool results that require frontend Zustand action
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    
    // In Vercel AI SDK, tool invocations live on the assistant's message or the tool results
    if (lastMessage) {
      lastMessage.parts?.forEach(part => {
        if (part.type === "tool-invocation") {
            const invocation = part.toolInvocation;
            if (invocation.state === "result") {
               if (invocation.toolName === "add_to_cart") {
                  const res = invocation.result;
                  if (res?.action === "ADD_TO_CART_FRONTEND_EVENT") {
                    addItemToCart(res.product);
                    // Optionally open cart: openCart();
                  }
               }
            }
        }
      });
      // Fallback for older/different AI SDK structure
      if (lastMessage.toolInvocations) {
        lastMessage.toolInvocations.forEach((invocation) => {
          if (invocation.toolName === "add_to_cart" && "result" in invocation) {
            const res = invocation.result as any;
            if (res?.action === "ADD_TO_CART_FRONTEND_EVENT") {
              addItemToCart(res.product);
            }
          }
        });
      }
    }
  }, [messages, addItemToCart]);

  const toggleListening = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(input + (input.length > 0 ? " " : "") + transcript);
      };
      
      recognition.onend = () => setIsListening(false);
      
      recognition.start();
      recognitionRef.current = recognition;
    } else {
      alert("Voice recognition not supported in this browser. Try Chrome.");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-mono">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="mb-4 w-80 sm:w-96 bg-black border-2 border-yellow-500 flex flex-col shadow-[10px_10px_0px_rgba(234,179,8,0.2)]"
          >
            {/* Header: Hard terminal style */}
            <div className="bg-yellow-500 p-3 flex justify-between items-center text-black">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                <div>
                  <h3 className="font-bold text-xs tracking-widest uppercase">Makerly_AI_Core</h3>
                  <p className="text-[9px] font-bold uppercase opacity-80 border border-black/20 inline-block px-1 mt-0.5">Groq LPU Enabled</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-black hover:bg-black hover:text-yellow-500 transition-colors p-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            {/* Chat Body */}
            <div className="h-80 p-4 border-b border-dashed border-zinc-800 overflow-y-auto flex flex-col gap-4 bg-[#09090b] scrollbar-thin scrollbar-thumb-zinc-700">
              <div className="border border-zinc-800 bg-black p-3 max-w-[85%] relative">
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-zinc-500"></div>
                <p className="text-xs text-zinc-300 font-bold leading-relaxed">
                  System initialized. I can extract Bill of Materials, add items to your cart, or submit corporate lead inquiries. Speak or type to begin_
                </p>
              </div>
              
              {messages.map((m, i) => (
                <div 
                  key={i} 
                  className={`border p-3 max-w-[85%] ${m.role === 'user' ? 'self-end border-yellow-500/50 bg-yellow-500/5' : 'border-zinc-800 bg-black relative'}`}
                >
                  <p className={`text-xs font-bold leading-relaxed whitespace-pre-wrap ${m.role === 'user' ? 'text-yellow-500' : 'text-zinc-300'}`}>
                    {m.role === 'user' ? 'Query_ ' : ''}{m.content}
                  </p>
                  
                  {/* Render Tool Invocations visually if needed */}
                  {m.toolInvocations?.map((toolInv) => (
                    <div key={toolInv.toolCallId} className="mt-2 pt-2 border-t border-dashed border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest">
                      [ Executing Tool: {toolInv.toolName}... ]
                      {toolInv.state === "result" && (
                         <span className="text-yellow-500 block mt-1">Status: Success_</span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Input - Console Style */}
            <form onSubmit={handleSubmit} className="p-3 bg-black flex gap-2 items-center">
              <span className="text-yellow-500 font-bold mt-1">C:\&gt;</span>
              <input 
                type="text" 
                value={input}
                onChange={handleInputChange}
                placeholder="Enter command query..." 
                className="w-full bg-transparent border-b border-dashed border-zinc-700 py-2 text-xs text-white focus:outline-none focus:border-yellow-500 placeholder-zinc-700 font-bold font-mono"
              />
              <button 
                type="button"
                onClick={toggleListening}
                className={`p-2 transition-colors ${isListening ? 'text-red-500 animate-pulse' : 'text-zinc-500 hover:text-yellow-500'}`}
                title="Voice Input"
              >
                {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
              <button type="submit" className="p-2 text-zinc-500 hover:text-yellow-500 transition-colors uppercase text-xs font-bold tracking-widest border border-transparent hover:border-yellow-500/30">
                Run
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 border border-dashed flex items-center justify-center transition-all duration-300 hover:scale-105 rounded-none z-50 ${
          isOpen 
            ? "bg-black border-yellow-500 text-yellow-500" 
            : "bg-yellow-500 border-black text-black hover:bg-yellow-400 shadow-[5px_5px_0px_rgba(250,204,21,0.2)]"
        }`}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        ) : (
          <span className="font-bold text-xs uppercase tracking-tighter">AI_OS</span>
        )}
      </button>
    </div>
  );
}
