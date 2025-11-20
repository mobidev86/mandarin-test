import React from 'react';
import { splitPinyinSyllables, extractTone, getToneColor } from '../utils/pinyin';

const CardDisplay = ({ card, showAnswer = false }) => {
  const syllables = splitPinyinSyllables(card.pinyin);

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8 bg-white rounded-lg shadow-lg">
      <div className="text-6xl font-bold mb-6 text-gray-800">
        {card.character}
      </div>
      
      {showAnswer && (
        <>
          <div className="text-2xl mb-4 flex flex-wrap justify-center gap-2">
            {syllables.map((syllable, index) => {
              const tone = extractTone(syllable);
              const base = syllable.replace(/[1-5]$/, '');
              const colorClass = getToneColor(tone);
              return (
                <span key={index} className={colorClass}>
                  {base}
                  <span className="text-sm align-super">{tone}</span>
                </span>
              );
            })}
          </div>
          
          <div className="text-xl text-gray-600 mb-4">
            {card.english}
          </div>
          
          <div className="text-sm text-gray-500">
            {card.hskLevel}
          </div>
        </>
      )}
    </div>
  );
};

export default CardDisplay;

