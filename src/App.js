import React, { useState, useEffect } from 'react';
import { initializeCards } from './data/vocab';
import { updateCard, getNextCard } from './utils/srs';
import { saveCards, loadCards } from './utils/storage';
import StudyCard from './components/StudyCard';

function App() {
  const [cards, setCards] = useState([]);
  const [currentCard, setCurrentCard] = useState(null);
  const [reviewMode, setReviewMode] = useState(false);

  // Initialize cards on mount
  useEffect(() => {
    const savedCards = loadCards();
    if (savedCards && savedCards.length > 0) {
      setCards(savedCards);
    } else {
      const initialCards = initializeCards();
      setCards(initialCards);
      saveCards(initialCards);
    }
  }, []);

  // Update current card when cards change
  useEffect(() => {
    if (cards.length > 0) {
      const next = getNextCard(cards, reviewMode);
      setCurrentCard(next);
    }
  }, [cards, reviewMode]);

  const handleGrade = (card, grade) => {
    const updatedCard = updateCard(card, grade);
    const updatedCards = cards.map(c => 
      c.id === card.id ? updatedCard : c
    );
    setCards(updatedCards);
    saveCards(updatedCards);
    
    // Get next card (use reviewMode to allow reviewing non-due cards)
    const next = getNextCard(updatedCards, reviewMode);
    setCurrentCard(next);
  };

  const handleStartReview = () => {
    setReviewMode(true);
    if (cards.length > 0) {
      const next = getNextCard(cards, true);
      setCurrentCard(next);
    }
  };

  const handleResetReview = () => {
    if (window.confirm('Are you sure you want to reset all cards? This will reset all progress and start from the beginning.')) {
      const resetCards = initializeCards();
      setCards(resetCards);
      saveCards(resetCards);
      setReviewMode(false);
      const next = getNextCard(resetCards, false);
      setCurrentCard(next);
    }
  };

  const dueCardsCount = cards.filter(c => c.nextReviewAt <= Date.now()).length;
  const allCardsDone = cards.length > 0 && dueCardsCount === 0;

  if (!currentCard && !allCardsDone) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl text-gray-600">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Mandarin Flashcards
          </h1>
          <p className="text-gray-600 mb-4">
            Study with spaced repetition
          </p>
          <button
            onClick={handleResetReview}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm font-medium"
          >
            Reset Review
          </button>
        </header>

        {allCardsDone && !reviewMode ? (
          <div className="bg-white rounded-xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              All Done!
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              You've completed all cards for now. Come back later to review them again.
            </p>
            <div className="text-sm text-gray-500 mb-6">
              <p>Next review: {cards.length > 0 && new Date(Math.min(...cards.map(c => c.nextReviewAt))).toLocaleString()}</p>
            </div>
            <button
              onClick={handleStartReview}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-lg"
            >
              Start Review Again
            </button>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl shadow-xl p-6">
              <StudyCard card={currentCard} onGrade={handleGrade} />
            </div>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Cards due: {dueCardsCount} / {cards.length}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
