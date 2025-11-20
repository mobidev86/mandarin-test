// SM-2-lite algorithm for spaced repetition
// Grades: 'again' (0), 'good' (1), 'easy' (2)

export const updateCard = (card, grade) => {
  const now = Date.now();
  let { ease, interval, nextReviewAt } = card;

  if (grade === 'again') {
    // Reset: start over
    ease = Math.max(1.3, ease - 0.2);
    interval = 1;
    nextReviewAt = now;
  } else if (grade === 'good') {
    // Good: increase interval
    if (interval === 1) {
      interval = 2;
    } else if (interval === 2) {
      interval = 4;
    } else {
      interval = Math.round(interval * ease);
    }
    ease = Math.max(1.3, ease + 0.1);
    nextReviewAt = now + interval * 24 * 60 * 60 * 1000; // Convert days to milliseconds
  } else if (grade === 'easy') {
    // Easy: larger increase
    if (interval === 1) {
      interval = 4;
    } else {
      interval = Math.round(interval * ease * 1.3);
    }
    ease = Math.max(1.3, ease + 0.15);
    nextReviewAt = now + interval * 24 * 60 * 60 * 1000;
  }

  return {
    ...card,
    ease,
    interval,
    nextReviewAt,
  };
};

// Get the next card to review (due soonest)
export const getNextCard = (cards, allowAllCards = false) => {
  const now = Date.now();
  const dueCards = cards.filter(card => card.nextReviewAt <= now);
  
  if (dueCards.length === 0) {
    // If no cards are due and allowAllCards is false, return null
    if (!allowAllCards) {
      return null;
    }
    // Otherwise, return the card due soonest (even if in the future)
    return cards.reduce((earliest, card) => 
      card.nextReviewAt < earliest.nextReviewAt ? card : earliest
    , cards[0]);
  }
  
  // Return the card due soonest among due cards
  return dueCards.reduce((earliest, card) => 
    card.nextReviewAt < earliest.nextReviewAt ? card : earliest
  , dueCards[0]);
};

