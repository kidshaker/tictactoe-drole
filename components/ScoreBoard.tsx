"use client";
import { motion } from "framer-motion";

interface ScoreBoardProps {
  emojiP1: string;
  emojiP2: string;
  scoreP1: number;
  scoreP2: number;
  draws: number;
  labelP1: string;
  labelP2: string;
  currentPlayer: "X" | "O";
}

// Score en haut, mobile-first
export default function ScoreBoard({
  emojiP1,
  emojiP2,
  scoreP1,
  scoreP2,
  draws,
  labelP1,
  labelP2,
  currentPlayer,
}: ScoreBoardProps) {
  return (
    <div className="w-full max-w-md mx-auto grid grid-cols-3 gap-2 sm:gap-3 mb-4">
      <motion.div
        animate={{ scale: currentPlayer === "X" ? 1.05 : 1 }}
        className={`
          rounded-2xl p-3 text-center backdrop-blur-md
          ${currentPlayer === "X" ? "bg-white/90 ring-2 ring-pink-400 shadow-lg" : "bg-white/40"}
        `}
      >
        <div className="text-3xl sm:text-4xl">{emojiP1}</div>
        <div className="text-xs text-gray-700 font-semibold mt-1 truncate">{labelP1}</div>
        <div className="text-2xl font-bold text-purple-700">{scoreP1}</div>
      </motion.div>

      <div className="rounded-2xl p-3 text-center bg-white/30 backdrop-blur-md">
        <div className="text-3xl sm:text-4xl">🤝</div>
        <div className="text-xs text-gray-700 font-semibold mt-1">Nuls</div>
        <div className="text-2xl font-bold text-gray-700">{draws}</div>
      </div>

      <motion.div
        animate={{ scale: currentPlayer === "O" ? 1.05 : 1 }}
        className={`
          rounded-2xl p-3 text-center backdrop-blur-md
          ${currentPlayer === "O" ? "bg-white/90 ring-2 ring-purple-400 shadow-lg" : "bg-white/40"}
        `}
      >
        <div className="text-3xl sm:text-4xl">{emojiP2}</div>
        <div className="text-xs text-gray-700 font-semibold mt-1 truncate">{labelP2}</div>
        <div className="text-2xl font-bold text-purple-700">{scoreP2}</div>
      </motion.div>
    </div>
  );
}
