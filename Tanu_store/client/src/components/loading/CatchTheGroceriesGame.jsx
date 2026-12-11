import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Timer, Sparkles } from 'lucide-react';

const GROCERY_TOKENS = [
  { id: 'mango', emoji: '🥭', label: 'Alphonso', points: 15 },
  { id: 'milk', emoji: '🥛', label: 'Fresh Milk', points: 10 },
  { id: 'rice', emoji: '🍚', label: 'Basmati', points: 10 },
  { id: 'masala', emoji: '🌶️', label: 'Spices', points: 15 },
  { id: 'ghee', emoji: '🍯', label: 'Cow Ghee', points: 20 },
  { id: 'veggie', emoji: '🥦', label: 'Veggies', points: 10 }
];

export default function CatchTheGroceriesGame({ onClose }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const spawner = setInterval(() => {
      const token = GROCERY_TOKENS[Math.floor(Math.random() * GROCERY_TOKENS.length)];
      const newItem = {
        uid: `${Date.now()}-${Math.random()}`,
        ...token,
        x: 12 + Math.random() * 74,
        y: 18 + Math.random() * 62
      };
      setItems((prev) => [...prev.slice(-6), newItem]);
    }, 750);

    return () => clearInterval(spawner);
  }, [timeLeft]);

  const handleCatch = (uid, points) => {
    setScore((s) => s + points);
    setItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  return (
    <div className="w-full max-w-md mx-auto glass-panel-strong rounded-2xl p-5 relative overflow-hidden border border-[#5B8CFF]/30">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#5B8CFF]" />
          <h4 className="font-bold text-sm">Catch the Groceries</h4>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#173FAD]/30 text-[#5B8CFF]">
            <Trophy className="w-3.5 h-3.5" /> {score} pts
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/10">
            <Timer className="w-3.5 h-3.5" /> {timeLeft}s
          </span>
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close mini game"
              className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <p className="text-xs opacity-75 mb-3">
        Tap the floating Indian groceries while we finish preparing your store!
      </p>

      <div className="relative h-52 rounded-xl bg-gradient-to-b from-[#173FAD]/20 to-[#050505]/40 border border-white/10 overflow-hidden select-none">
        {timeLeft === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <Trophy className="w-9 h-9 text-[#5B8CFF] mb-2" />
            <p className="font-bold text-base">Basket Full! Final Score: {score}</p>
            <button
              onClick={() => {
                setScore(0);
                setTimeLeft(20);
                setItems([]);
              }}
              className="mt-3 px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
            >
              Play Again
            </button>
          </div>
        ) : (
          <AnimatePresence>
            {items.map((item) => (
              <motion.button
                key={item.uid}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, y: [0, -8, 0] }}
                exit={{ scale: 1.4, opacity: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => handleCatch(item.uid, item.points)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center p-2 rounded-2xl glass-panel hover:border-[#5B8CFF] active:scale-90 cursor-pointer shadow-lg"
              >
                <span className="text-2xl">{item.emoji}</span>
                <span className="text-[10px] font-bold text-[#5B8CFF]">+{item.points}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
