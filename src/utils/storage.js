const STORAGE_KEY = 'mandarin-flashcards';

// Save cards to LocalStorage
export const saveCards = (cards) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Failed to save cards to LocalStorage:', error);
  }
};

// Load cards from LocalStorage
export const loadCards = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const cards = JSON.parse(stored);
      // Ensure all cards have required SRS fields
      return cards.map(card => ({
        ...card,
        ease: card.ease || 2.5,
        interval: card.interval || 1,
        nextReviewAt: card.nextReviewAt || Date.now(),
      }));
    }
  } catch (error) {
    console.error('Failed to load cards from LocalStorage:', error);
  }
  return null;
};

// Clear stored cards
export const clearCards = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear cards from LocalStorage:', error);
  }
};

