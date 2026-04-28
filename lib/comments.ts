// Commentaires sarcastiques bienveillants tirés à chaque coup
export const MOVE_COMMENTS = [
  "Ah… intéressant comme choix 🤔",
  "Sérieusement ? Ce coup ?",
  "Bon, ça va, on a vu pire",
  "Ouais, voilà, là c'est mieux",
  "Oh non, pas encore !",
  "Tu vas vraiment me laisser gagner ?",
  "Stratégie de boomer 👴",
  "Hmm hmm hmm…",
  "T'es sûr de toi ?",
  "Aïe, ça pique",
  "Bon, on avance, on avance…",
  "C'est… audacieux 😬",
  "Mouais 🥱",
  "Tu joues les yeux fermés ou quoi ?",
  "Ah ouais, comme ça d'accord",
  "J'ai vu mieux, j'ai vu pire",
  "Joli ! (non)",
  "C'est ton dernier mot ? 🎤",
  "Bah voilà, fallait commencer par là !",
  "Suspense insoutenable 🍿",
  "Tac. Là. Pourquoi pas.",
  "On dirait ma grand-mère qui joue 👵",
];

export const WIN_PLAYER = "Bravo ! T'es un génie 🧠";
export const WIN_AI = "Hahaha tu pensais vraiment me battre ? 😏";
export const WIN_P1 = "🏆 Joueur 1 remporte la manche !";
export const WIN_P2 = "🏆 Joueur 2 remporte la manche !";
export const DRAW = "Bon, on est aussi nuls l'un que l'autre 😅";

export function getRandomComment(): string {
  return MOVE_COMMENTS[Math.floor(Math.random() * MOVE_COMMENTS.length)];
}
