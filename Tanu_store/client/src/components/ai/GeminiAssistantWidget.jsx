import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, X, Bot, PlusCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { geminiService } from '../../services/geminiService';
import { calculateDiscountedPrice, formatINR } from '../../utils/helpers';

const QUICK_PROMPTS = [
  "Build a ₹800 monthly grocery basket",
  "Ingredients for Kadhai Paneer dinner",
  "Best snacks & chai combos"
];

export default function GeminiAssistantWidget() {
  const { products, isAIOpen, setIsAIOpen } = useStore();
  const { addToCart } = useCart();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaste! I am your Tanu Store+ Gemini AI Grocery Planner. Ask for budget baskets, meal ingredients, or product alternatives!',
      products: []
    }
  ]);

  const sendPrompt = async (promptText) => {
    const query = (promptText || input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInput('');
    setLoading(true);

    try {
      const res = await geminiService.askGroceryAssistant({ prompt: query, products });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: res.reply,
          products: res.recommendedProducts || []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsAIOpen(!isAIOpen)}
        aria-label="Open AI Grocery Assistant"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm shadow-xl blue-glow cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span className="hidden sm:inline">AI Grocery Helper</span>
      </motion.button>

      {/* Drawer Modal */}
      <AnimatePresence>
        {isAIOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] max-w-md glass-panel-strong rounded-3xl border border-[#5B8CFF]/30 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Bot className="w-5 h-5" />
                <div>
                  <h3 className="font-extrabold text-sm">Tanu Store+ Gemini AI</h3>
                  <p className="text-[10px] text-white/80">Smart Budget & Recipe Grocery Planner</p>
                </div>
              </div>
              <button
                onClick={() => setIsAIOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl max-w-[88%] text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#2563EB] text-white rounded-br-none'
                        : 'glass-panel rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>

                  {m.products?.length > 0 && (
                    <div className="mt-2 w-full space-y-1.5">
                      {m.products.map((prod) => {
                        const price = calculateDiscountedPrice(prod.price, prod.discount);
                        return (
                          <div
                            key={prod.id}
                            className="glass-panel rounded-xl p-2 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="font-bold truncate">{prod.name}</p>
                              <p className="opacity-70">
                                {prod.unit} • <strong className="text-[#5B8CFF]">{formatINR(price)}</strong>
                              </p>
                            </div>
                            <button
                              onClick={() => addToCart(prod, 1)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#173FAD] text-white font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <PlusCircle className="w-3.5 h-3.5" /> Add
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="text-xs opacity-70 animate-pulse">Gemini is curating your list...</div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto border-t border-white/10">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  onClick={() => sendPrompt(qp)}
                  className="px-2.5 py-1 rounded-full glass-panel text-[11px] whitespace-nowrap hover:border-[#5B8CFF] cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt();
              }}
              className="p-3 border-t border-white/10 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for a ₹1000 basket or recipe..."
                className="flex-1 px-3.5 py-2 rounded-xl glass-input text-xs"
              />
              <button
                type="submit"
                disabled={loading}
                className="p-2.5 rounded-xl bg-[#2563EB] text-white cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
