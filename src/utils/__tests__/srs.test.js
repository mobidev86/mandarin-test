import { updateCard, getNextCard } from '../srs';

describe('SRS Algorithm', () => {
  describe('updateCard', () => {
    const baseCard = {
      id: 1,
      character: '你',
      pinyin: 'ni3',
      english: 'you',
      hskLevel: 'HSK1',
      ease: 2.5,
      interval: 1,
      nextReviewAt: Date.now(),
    };

    test('should reset card on "again" grade', () => {
      const updated = updateCard(baseCard, 'again');
      expect(updated.ease).toBeLessThan(baseCard.ease);
      expect(updated.interval).toBe(1);
      expect(updated.nextReviewAt).toBeLessThanOrEqual(Date.now());
    });

    test('should increase interval on "good" grade', () => {
      const updated = updateCard(baseCard, 'good');
      expect(updated.interval).toBeGreaterThan(baseCard.interval);
      expect(updated.ease).toBeGreaterThan(baseCard.ease);
      expect(updated.nextReviewAt).toBeGreaterThan(Date.now());
    });

    test('should increase interval more on "easy" grade', () => {
      const updated = updateCard(baseCard, 'easy');
      expect(updated.interval).toBeGreaterThan(baseCard.interval);
      expect(updated.ease).toBeGreaterThan(baseCard.ease);
      expect(updated.nextReviewAt).toBeGreaterThan(Date.now());
    });

    test('should handle multiple "good" grades', () => {
      let card = { ...baseCard };
      card = updateCard(card, 'good');
      expect(card.interval).toBe(2);
      card = updateCard(card, 'good');
      expect(card.interval).toBe(4);
    });

    test('should maintain minimum ease of 1.3', () => {
      let card = { ...baseCard, ease: 1.3 };
      card = updateCard(card, 'again');
      expect(card.ease).toBeGreaterThanOrEqual(1.3);
    });
  });

  describe('getNextCard', () => {
    const now = Date.now();
    const cards = [
      {
        id: 1,
        nextReviewAt: now - 1000, // Due
      },
      {
        id: 2,
        nextReviewAt: now + 1000, // Not due
      },
      {
        id: 3,
        nextReviewAt: now - 500, // Due, but later than card 1
      },
    ];

    test('should return card due soonest among due cards', () => {
      const next = getNextCard(cards);
      expect(next.id).toBe(1); // Earliest due time
    });

    test('should return earliest card when none are due', () => {
      const futureCards = cards.map(c => ({
        ...c,
        nextReviewAt: now + 10000,
      }));
      const next = getNextCard(futureCards);
      expect(next.nextReviewAt).toBe(now + 10000);
    });
  });
});

