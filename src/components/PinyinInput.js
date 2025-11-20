import React, { useState, useEffect } from 'react';
import { comparePinyin } from '../utils/pinyin';

const PinyinInput = ({ expectedPinyin, onCorrect, onIncorrect }) => {
  const [input, setInput] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    setInput('');
    setIsCorrect(null);
    setShowFeedback(false);
  }, [expectedPinyin]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const correct = comparePinyin(input, expectedPinyin);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setTimeout(() => {
        onCorrect();
        setInput('');
        setIsCorrect(null);
        setShowFeedback(false);
      }, 500);
    } else {
      onIncorrect();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex flex-col gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setIsCorrect(null);
            setShowFeedback(false);
          }}
          onKeyPress={handleKeyPress}
          placeholder="Type pinyin (e.g., ni3 hao3 or nǐ hǎo)"
          className={`px-4 py-3 text-lg border-2 rounded-lg focus:outline-none focus:ring-2 ${
            showFeedback
              ? isCorrect
                ? 'border-green-500 bg-green-50'
                : 'border-red-500 bg-red-50'
              : 'border-gray-300 focus:border-blue-500'
          }`}
          autoFocus
        />
        
        {showFeedback && !isCorrect && (
          <div className="text-red-600 text-sm">
            Incorrect. Try again.
          </div>
        )}
        
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Check
        </button>
      </div>
    </form>
  );
};

export default PinyinInput;

