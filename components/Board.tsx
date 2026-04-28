"use client";
import Cell from "./Cell";
import type { Board as BoardType } from "@/lib/ai";

interface BoardProps {
  board: BoardType;
  onCellClick: (i: number) => void;
  emojiP1: string;
  emojiP2: string;
  winningLine: number[] | null;
  disabled?: boolean;
}

// Plateau 3x3
export default function Board({ board, onCellClick, emojiP1, emojiP2, winningLine, disabled }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md mx-auto p-3 sm:p-4 rounded-3xl bg-white/20 backdrop-blur-md shadow-2xl">
      {board.map((value, i) => (
        <Cell
          key={i}
          value={value}
          onClick={() => onCellClick(i)}
          emojiP1={emojiP1}
          emojiP2={emojiP2}
          isWinning={winningLine?.includes(i)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
