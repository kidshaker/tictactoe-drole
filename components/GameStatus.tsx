"use client";
import { motion, AnimatePresence } from "framer-motion";

interface GameStatusProps {
  message: string;
  highlight?: boolean;
}

// Bulle de commentaire / status — drôle et animée
export default function GameStatus({ message, highlight }: GameStatusProps) {
  return (
    <div className="min-h-[80px] flex items-center justify-center px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={{ y: 20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`
            relative inline-block max-w-md text-center
            px-6 py-3 rounded-2xl
            text-base sm:text-lg font-medium
            shadow-lg
            ${highlight
              ? "bg-gradient-to-r from-yellow-300 to-orange-300 text-gray-900 text-xl sm:text-2xl font-bold"
              : "bg-white/90 text-gray-800"}
          `}
        >
          {message}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
