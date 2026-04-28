"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import Board from "@/components/Board";
import GameStatus from "@/components/GameStatus";
import ScoreBoard from "@/components/ScoreBoard";
import { getRandomPair } from "@/lib/emojis";
import { getRandomComment, WIN_PLAYER, WIN_AI, WIN_P1, WIN_P2, DRAW } from "@/lib/comments";
import { checkWinner, isDraw, getAIMove, type Board as BoardType, type CellValue } from "@/lib/ai";

type Mode = null | "2P" | "AI";

const EMPTY_BOARD: BoardType = Array(9).fill(null);

export default function Home() {
  const [mode, setMode] = useState<Mode>(null);
  const [board, setBoard] = useState<BoardType>(EMPTY_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [emojis, setEmojis] = useState<[string, string]>(["🐸", "🦒"]);
  const [comment, setComment] = useState<string>("");
  const [highlight, setHighlight] = useState<boolean>(false);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [scoreP1, setScoreP1] = useState(0);
  const [scoreP2, setScoreP2] = useState(0);
  const [draws, setDraws] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const aiTimeout = useRef<NodeJS.Timeout | null>(null);

  // Lance le confettis explosion
  const fireConfetti = () => {
    const duration = 1500;
    const end = Date.now() + duration;
    (function frame() {
      confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  // Démarre une nouvelle partie (réinit board + nouveaux emojis)
  const newGame = useCallback(() => {
    setBoard(EMPTY_BOARD);
    setCurrentPlayer("X");
    setEmojis(getRandomPair());
    setComment(mode === "AI" ? "À toi de jouer ! Bonne chance 😉" : "Que le meilleur gagne !");
    setHighlight(false);
    setWinningLine(null);
    setGameOver(false);
    setAiThinking(false);
    if (aiTimeout.current) clearTimeout(aiTimeout.current);
  }, [mode]);

  // Reset complet (retour au menu)
  const resetAll = () => {
    setMode(null);
    setBoard(EMPTY_BOARD);
    setScoreP1(0);
    setScoreP2(0);
    setDraws(0);
    setComment("");
    setHighlight(false);
    setWinningLine(null);
    setGameOver(false);
  };

  // Effet : init partie quand on choisit un mode
  useEffect(() => {
    if (mode) newGame();
  }, [mode, newGame]);

  // Gère un coup joué (humain ou IA)
  const playMove = (index: number, player: "X" | "O") => {
    setBoard((prev) => {
      if (prev[index] !== null || gameOver) return prev;
      const next = [...prev];
      next[index] = player;

      // Vérif fin de partie après ce coup
      const { winner, line } = checkWinner(next);
      if (winner) {
        setWinningLine(line);
        setGameOver(true);
        setHighlight(true);
        if (mode === "AI") {
          if (winner === "X") {
            setComment(WIN_PLAYER);
            setScoreP1((s) => s + 1);
            fireConfetti();
          } else {
            setComment(WIN_AI);
            setScoreP2((s) => s + 1);
          }
        } else {
          if (winner === "X") {
            setComment(WIN_P1);
            setScoreP1((s) => s + 1);
          } else {
            setComment(WIN_P2);
            setScoreP2((s) => s + 1);
          }
          fireConfetti();
        }
      } else if (isDraw(next)) {
        setGameOver(true);
        setHighlight(true);
        setComment(DRAW);
        setDraws((d) => d + 1);
      } else {
        setHighlight(false);
        setComment(getRandomComment());
        setCurrentPlayer(player === "X" ? "O" : "X");
      }
      return next;
    });
  };

  // Click humain
  const handleCellClick = (i: number) => {
    if (gameOver || board[i] !== null) return;
    if (mode === "AI" && currentPlayer !== "X") return; // tour de l'IA
    playMove(i, currentPlayer);
  };

  // Tour de l'IA (avec petit délai pour le suspense)
  useEffect(() => {
    if (mode !== "AI" || gameOver) return;
    if (currentPlayer !== "O") return;
    setAiThinking(true);
    aiTimeout.current = setTimeout(() => {
      setBoard((prev) => {
        const move = getAIMove(prev);
        if (move === -1) return prev;
        // déclenche le playMove via setTimeout pour cohérence du flow
        setTimeout(() => playMove(move, "O"), 0);
        return prev;
      });
      setAiThinking(false);
    }, 600);
    return () => {
      if (aiTimeout.current) clearTimeout(aiTimeout.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPlayer, mode, gameOver]);

  // Écran de sélection du mode
  if (!mode) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400">
        <div className="w-full max-w-md text-center">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl sm:text-6xl font-extrabold text-white drop-shadow-lg mb-2"
          >
            Tic-Tac-Toe
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-lg mb-10"
          >
            …mais en mode <span className="font-bold">drôle</span> 🤪
          </motion.p>

          <div className="flex flex-col gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setMode("2P")}
              className="rounded-2xl bg-white text-purple-700 font-bold text-xl py-5 shadow-xl"
            >
              🤝 2 joueurs
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setMode("AI")}
              className="rounded-2xl bg-gray-900 text-white font-bold text-xl py-5 shadow-xl"
            >
              🤖 Vs IA
            </motion.button>
          </div>

          <p className="text-white/70 text-sm mt-10">
            Démo KIDSHAKER · École Sainte Anne
          </p>
        </div>
      </main>
    );
  }

  // Écran de jeu
  const labelP1 = mode === "AI" ? "Vous" : "Joueur 1";
  const labelP2 = mode === "AI" ? "IA" : "Joueur 2";

  return (
    <main className="min-h-screen flex flex-col items-center p-4 sm:p-6 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400">
      <div className="w-full max-w-md flex justify-between items-center mb-4">
        <button
          onClick={resetAll}
          className="text-white/90 hover:text-white text-sm font-semibold"
        >
          ← Menu
        </button>
        <span className="text-white/90 text-sm font-semibold">
          {mode === "AI" ? "🤖 Vs IA" : "🤝 2 joueurs"}
        </span>
      </div>

      <ScoreBoard
        emojiP1={emojis[0]}
        emojiP2={emojis[1]}
        scoreP1={scoreP1}
        scoreP2={scoreP2}
        draws={draws}
        labelP1={labelP1}
        labelP2={labelP2}
        currentPlayer={currentPlayer}
      />

      <div className="my-2 sm:my-4">
        <GameStatus
          message={aiThinking ? "L'IA réfléchit… 🤖💭" : comment}
          highlight={highlight}
        />
      </div>

      <Board
        board={board}
        onCellClick={handleCellClick}
        emojiP1={emojis[0]}
        emojiP2={emojis[1]}
        winningLine={winningLine}
        disabled={gameOver || aiThinking || (mode === "AI" && currentPlayer === "O")}
      />

      <AnimatePresence>
        {gameOver && (
          <motion.button
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={newGame}
            className="mt-6 rounded-2xl bg-white text-purple-700 font-bold text-lg px-8 py-4 shadow-xl"
          >
            🔄 Nouvelle partie
          </motion.button>
        )}
      </AnimatePresence>

      <p className="text-white/70 text-xs mt-auto pt-6">
        Made with 💜 by KIDSHAKER
      </p>
    </main>
  );
}
