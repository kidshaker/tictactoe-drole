// IA Tic-Tac-Toe — minimax simple
// Player "X" = humain, "O" = IA (en interne)
export type CellValue = "X" | "O" | null;
export type Board = CellValue[];

const LINES: number[][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // lignes
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colonnes
  [0, 4, 8], [2, 4, 6],            // diagonales
];

export function checkWinner(board: Board): { winner: CellValue; line: number[] | null } {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return { winner: null, line: null };
}

export function isDraw(board: Board): boolean {
  return board.every((cell) => cell !== null) && !checkWinner(board).winner;
}

// Minimax: l'IA est "O" (maximisant), l'humain est "X" (minimisant)
function minimax(board: Board, isMaximizing: boolean, depth: number): number {
  const { winner } = checkWinner(board);
  if (winner === "O") return 10 - depth;
  if (winner === "X") return depth - 10;
  if (board.every((c) => c !== null)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = "O";
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = "X";
        best = Math.min(best, minimax(board, true, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }
}

export function getAIMove(board: Board): number {
  let bestScore = -Infinity;
  let bestMove = -1;
  const copy = [...board];
  for (let i = 0; i < 9; i++) {
    if (copy[i] === null) {
      copy[i] = "O";
      const score = minimax(copy, false, 0);
      copy[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  return bestMove;
}
