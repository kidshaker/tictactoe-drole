"use client";
import { motion, AnimatePresence } from "framer-motion";
import type { CellValue } from "@/lib/ai";

interface CellProps {
  value: CellValue;
  onClick: () => void;
  emojiP1: string;
  emojiP2: string;
  isWinning?: boolean;
  disabled?: boolean;
}

// Une case du plateau — emoji animé spring quand on clique
export default function Cell({ value, onClick, emojiP1, emojiP2, isWinning, disabled }: CellProps) {
  const display = value === "X" ? emojiP1 : value === "O" ? emojiP2 : null;

  return (
    <motion.button
      whileHover={{ scale: value || disabled ? 1 : 1.05 }}
      whileTap={{ scale: value || disabled ? 1 : 0.92 }}
      onClick={onClick}
      disabled={!!value || disabled}
      className={`
        aspect-square w-full rounded-2xl
        bg-white/80 backdrop-blur-sm shadow-lg
        flex items-center justify-center
        text-5xl sm:text-6xl md:text-7xl
        transition-colors
        ${isWinning ? "bg-yellow-300/90 ring-4 ring-yellow-500" : "hover:bg-white"}
        ${!value && !disabled ? "cursor-pointer" : "cursor-default"}
        disabled:opacity-100
      `}
    >
      <AnimatePresence mode="wait">
        {display && (
          <motion.span
            key={display}
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            {display}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
