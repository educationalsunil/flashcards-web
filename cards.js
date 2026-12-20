export const RATINGS = Object.freeze({ 0: 'None', 1: 'Again', 2: 'Good', 3: 'Easy' });
export function normalizeCard(input) {
  const card = {
    id: input.id || crypto.randomUUID(),
    key: String(input.key || ''),
    category: String(input.category || '').trim(),
    flashcard: String(input.flashcard || ''),
    description: String(input.description || ''),
    reviewFlag: String(input.reviewFlag || 'N').toUpperCase(),
  };
  if (!card.category || !card.flashcard.trim()) throw new Error('Category and Card Name are required.');
  if (!/^[YN](?:[1-3])?$/.test(card.reviewFlag)) throw new Error('Invalid ReviewFlag.');
  return card;
}
export function contentIdentity(card) { return `${card.category.trim().toLowerCase()}\0${card.flashcard}\0${card.description}`; }
export function duplicateQuestion(cards, candidate, excludeId = null) {
  const name = candidate.flashcard.trim().toLowerCase();
  return cards.some(card => card.id !== excludeId && card.flashcard.trim().toLowerCase() === name);
}
export function matchesMode(card, mode) {
  if (mode === 'All') return true;
  const rating = Number(card.reviewFlag.slice(-1)) || 0;
  if (mode === 'NotFlagged') return rating === 0;
  return RATINGS[rating] === mode;
}
export function setRating(card, rating) {
  const flag = card.reviewFlag.startsWith('Y') ? 'Y' : 'N';
  return { ...card, reviewFlag: `${flag}${rating}` };
}
