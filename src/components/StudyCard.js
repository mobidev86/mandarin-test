import React, { useState } from 'react';
import CardDisplay from './CardDisplay';
import PinyinInput from './PinyinInput';

const StudyCard = ({ card, onGrade }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  const handleInputCorrect = () => {
    setShowAnswer(true);
  };

  const handleInputIncorrect = () => {
    // Keep trying until correct
  };

  const handleGrade = (grade) => {
    onGrade(card, grade);
    setShowAnswer(false);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <CardDisplay card={card} showAnswer={showAnswer} />
      
      {!showAnswer ? (
        <PinyinInput
          expectedPinyin={card.pinyin}
          onCorrect={handleInputCorrect}
          onIncorrect={handleInputIncorrect}
        />
      ) : (
        <div className="flex flex-col gap-3 w-full max-w-md">
          <div className="text-center text-sm text-gray-600 mb-2">
            How well did you know this?
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => handleGrade('again')}
              className="flex-1 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 font-medium"
            >
              Again
            </button>
            <button
              onClick={() => handleGrade('good')}
              className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            >
              Good
            </button>
            <button
              onClick={() => handleGrade('easy')}
              className="flex-1 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 font-medium"
            >
              Easy
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyCard;

