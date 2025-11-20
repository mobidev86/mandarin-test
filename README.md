# Mandarin Flashcard App

A minimal web application for studying Mandarin vocabulary with spaced repetition (SRS) and tone-aware pinyin input validation.

## Features

- **20 Preloaded Vocabulary Items**: HSK1 and HSK2 level words
- **Spaced Repetition System (SM-2-lite)**: Tracks ease factor, interval, and next review time
- **Tone-Aware Input**: Accepts both tone numbers (ni3) and diacritics (nǐ)
- **Tone Coloring**: Visual color coding for tones (1=red, 2=orange, 3=green, 4=blue, neutral=gray)
- **LocalStorage Persistence**: Progress is saved and restored on page reload
- **Study Loop**: Shows one card at a time with Again/Good/Easy grading buttons

## Quickstart

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Running Tests

```bash
npm test
```

### Building for Production

```bash
npm run build
```

## Architecture

### Project Structure

```
src/
├── components/
│   ├── CardDisplay.js      # Displays character, pinyin, and English
│   ├── PinyinInput.js      # Input field with tone-aware validation
│   └── StudyCard.js        # Main study card component
├── data/
│   └── vocab.js            # Preloaded vocabulary dataset
├── utils/
│   ├── srs.js              # SM-2-lite algorithm implementation
│   ├── pinyin.js           # Pinyin normalization and comparison
│   ├── storage.js          # LocalStorage persistence
│   └── __tests__/          # Unit tests
└── App.js                  # Main application component
```

### Key Components

**SRS Algorithm (`src/utils/srs.js`)**
- Implements SM-2-lite spaced repetition
- Tracks `ease` (default 2.5), `interval` (days), and `nextReviewAt` (timestamp)
- Updates card state based on grade: Again (reset), Good (increase), Easy (larger increase)
- Selects next card by earliest due time

**Pinyin Utilities (`src/utils/pinyin.js`)**
- Normalizes between diacritic and number formats
- Tone-aware comparison: accepts both "ni3 hao3" and "nǐ hǎo"
- Extracts tones for color coding
- Handles multi-syllable words with space separation

**Persistence (`src/utils/storage.js`)**
- Saves card states to LocalStorage
- Restores progress on app load
- Handles missing or corrupted data gracefully

### Study Flow

1. App loads cards from LocalStorage or initializes with default dataset
2. Selects next card due for review (earliest `nextReviewAt`)
3. User sees character and types pinyin
4. Input is validated tone-aware (both formats accepted)
5. On correct input, answer is revealed with grade buttons
6. User grades: Again/Good/Easy
7. Card state updated with SRS algorithm
8. Progress saved to LocalStorage
9. Next card selected and displayed

## Time Tracking

**Total Time: ~2 hours**

- Project setup and Tailwind configuration: 15 minutes
- Data layer and vocabulary dataset: 10 minutes
- SRS algorithm implementation: 20 minutes
- Pinyin utilities (normalization and comparison): 30 minutes
- React components (CardDisplay, PinyinInput, StudyCard): 25 minutes
- Main App component and study loop: 15 minutes
- LocalStorage persistence: 10 minutes
- Unit tests: 15 minutes
- README and documentation: 10 minutes

## Testing

Unit tests cover:
- SRS algorithm: card updates for all grades, next card selection
- Pinyin utilities: normalization, tone extraction, comparison

Run tests with:
```bash
npm test
```

## Acceptance Criteria

✅ Can grade and advance; due ordering respected  
✅ "ni3 hao3" and "nǐ hǎo" both pass for 你好; wrong tone fails  
✅ Colors reflect tones per syllable  
✅ Refresh retains scheduling state  

## Technology Stack

- **React** (Create React App)
- **Tailwind CSS** (styling)
- **LocalStorage** (persistence)
- **Jest** (testing)

## License

MIT
