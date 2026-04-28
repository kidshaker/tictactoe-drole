// Paires d'emojis marrants — au moins 15 paires
export const EMOJI_PAIRS: [string, string][] = [
  ["🐸", "🦒"],
  ["🍕", "🌮"],
  ["🦆", "🐙"],
  ["🦄", "🦖"],
  ["🍩", "🥑"],
  ["🐱", "🐶"],
  ["🦝", "🦔"],
  ["🐙", "🦞"],
  ["🌭", "🥨"],
  ["🍔", "🌯"],
  ["🐧", "🦩"],
  ["🦥", "🦦"],
  ["🐉", "🐲"],
  ["🤖", "👽"],
  ["🎩", "👑"],
  ["🦊", "🐺"],
  ["🍦", "🍰"],
  ["🌵", "🌴"],
  ["🐢", "🐇"],
  ["🍄", "🌶️"],
];

export function getRandomPair(): [string, string] {
  return EMOJI_PAIRS[Math.floor(Math.random() * EMOJI_PAIRS.length)];
}
