import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { Bike, ShoppingBag, PackageCheck } from 'lucide-react';
import CatchTheGroceriesGame from './CatchTheGroceriesGame';

const LOADING_MESSAGES = [
  "Checking fresh morning stock at Tanu General Store Plus...",
  "Preparing express neighborhood delivery routes...",
  "Curating best INR discounts on daily essentials..."
];

export default function StoreLoader({ isLoading = false, showGame = false }) {
  const scooterRef = useRef(null);
  const [msgIndex, setMsgIndex] = useState(0);
  const [gameDismissed, setGameDismissed] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setGameDismissed(false);
      return;
    }
    const msgTimer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1800);

    if (scooterRef.current) {
      gsap.to(scooterRef.current, {
        x: 18,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    }

    return () => clearInterval(msgTimer);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 bg-[#050505]/85 backdrop-blur-xl text-white"
    >
      <div className="max-w-md w-full text-center space-y-5">
        {/* Animated Shop Emblem & Delivery Scooter */}
        <div className="flex items-center justify-center gap-4">
          <motion.div
            animate={{ rotate: [0, -6, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#173FAD] to-[#5B8CFF] flex items-center justify-center shadow-xl blue-glow"
          >
            <ShoppingBag className="w-7 h-7 text-white" />
          </motion.div>

          <div ref={scooterRef} className="p-3 rounded-2xl glass-panel text-[#5B8CFF]">
            <Bike className="w-7 h-7" />
          </div>

          <div className="p-3 rounded-2xl glass-panel text-white/80">
            <PackageCheck className="w-7 h-7" />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-extrabold tracking-tight">Tanu General Store Plus</h3>
          <p className="text-sm text-[#9CA3AF] mt-1">{LOADING_MESSAGES[msgIndex]}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 mx-auto h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-gradient-to-r from-[#173FAD] via-[#2563EB] to-[#5B8CFF] rounded-full"
          />
        </div>

        {/* Mini game appears ONLY if loading exceeds 2 seconds */}
        {showGame && !gameDismissed && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <CatchTheGroceriesGame onClose={() => setGameDismissed(true)} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
