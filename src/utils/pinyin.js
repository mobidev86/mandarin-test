// Pinyin tone diacritics mapping
const TONE_MARKS = {
  'a': ['ā', 'á', 'ǎ', 'à', 'a'],
  'e': ['ē', 'é', 'ě', 'è', 'e'],
  'i': ['ī', 'í', 'ǐ', 'ì', 'i'],
  'o': ['ō', 'ó', 'ǒ', 'ò', 'o'],
  'u': ['ū', 'ú', 'ǔ', 'ù', 'u'],
  'ü': ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
};

// Reverse mapping: diacritic -> {vowel, tone}
// Only include marked diacritics (tones 1-4), not plain vowels (tone 5)
const DIACRITIC_TO_TONE = {};
Object.keys(TONE_MARKS).forEach(vowel => {
  TONE_MARKS[vowel].forEach((mark, index) => {
    // Only add marked diacritics (index 0-3), skip plain vowels (index 4)
    if (index < 4) {
      DIACRITIC_TO_TONE[mark] = { vowel, tone: index + 1 };
    }
  });
});

// Normalize pinyin: convert diacritics to tone numbers (nǐ → ni3)
export const normalizeToNumbers = (pinyin) => {
  // Process each syllable separately (space-separated)
  const syllables = pinyin.split(/\s+/);
  return syllables.map(syllable => {
    if (!syllable) return syllable;
    
    // Check if syllable already has a tone number
    if (syllable.match(/[1-5]$/)) {
      return syllable; // Already normalized
    }
    
    // Find diacritic vowel and extract tone
    let tone = 5; // Default to neutral
    let normalizedSyllable = '';
    
    for (let i = 0; i < syllable.length; i++) {
      const char = syllable[i];
      
      if (DIACRITIC_TO_TONE[char]) {
        // Found a diacritic vowel
        const { vowel, tone: extractedTone } = DIACRITIC_TO_TONE[char];
        normalizedSyllable += vowel;
        tone = extractedTone;
      } else {
        // Regular character
        normalizedSyllable += char;
      }
    }
    
    // Append tone number at the end (unless it's neutral/5, which we can omit or include)
    return normalizedSyllable + tone;
  }).join(' ');
};

// Normalize pinyin: convert tone numbers to diacritics (ni3 → nǐ)
export const normalizeToDiacritics = (pinyin) => {
  // Process each syllable separately (space-separated)
  const syllables = pinyin.split(/\s+/);
  return syllables.map(syllable => {
    if (!syllable) return syllable;
    
    // Find the tone number at the end
    const toneMatch = syllable.match(/([1-5])$/);
    if (!toneMatch) return syllable; // No tone number found
    
    const tone = parseInt(toneMatch[1], 10);
    const base = syllable.slice(0, -1); // Remove the tone number
    
    // Find the first vowel in the base
    let firstVowelIndex = -1;
    for (let i = 0; i < base.length; i++) {
      if (base[i] in TONE_MARKS || base[i] === 'v') {
        firstVowelIndex = i;
        break;
      }
    }
    
    if (firstVowelIndex === -1) return syllable; // No vowel found
    
    // Replace the first vowel with its diacritic version
    const vowel = base[firstVowelIndex] === 'v' ? 'ü' : base[firstVowelIndex];
    if (vowel in TONE_MARKS && TONE_MARKS[vowel][tone - 1]) {
      const diacritic = TONE_MARKS[vowel][tone - 1];
      return base.slice(0, firstVowelIndex) + diacritic + base.slice(firstVowelIndex + 1);
    }
    
    return syllable;
  }).join(' ');
};

// Extract tone from a syllable (handles both formats)
export const extractTone = (syllable) => {
  // Check for tone number
  const toneMatch = syllable.match(/([1-5])$/);
  if (toneMatch) {
    return parseInt(toneMatch[1], 10);
  }
  
  // Check for diacritic
  for (const [, marks] of Object.entries(TONE_MARKS)) {
    for (let tone = 1; tone <= 5; tone++) {
      if (syllable.includes(marks[tone - 1])) {
        return tone;
      }
    }
  }
  
  // No tone found, assume neutral (5)
  return 5;
};

// Compare two pinyin strings tone-aware
export const comparePinyin = (input, expected) => {
  // Normalize both to number format for comparison
  const normalizedInput = normalizeToNumbers(input.trim().toLowerCase());
  const normalizedExpected = normalizeToNumbers(expected.trim().toLowerCase());
  
  // Split into syllables (space-separated)
  const inputSyllables = normalizedInput.split(/\s+/).filter(s => s.length > 0);
  const expectedSyllables = normalizedExpected.split(/\s+/).filter(s => s.length > 0);
  
  if (inputSyllables.length !== expectedSyllables.length) {
    return false;
  }
  
  // Compare each syllable (including tone)
  for (let i = 0; i < inputSyllables.length; i++) {
    const inputSyl = inputSyllables[i];
    const expectedSyl = expectedSyllables[i];
    
    // Extract base (without tone) and tone separately
    const inputBase = inputSyl.replace(/[1-5]$/, '');
    const expectedBase = expectedSyl.replace(/[1-5]$/, '');
    const inputTone = extractTone(inputSyl);
    const expectedTone = extractTone(expectedSyl);
    
    // Both base and tone must match
    if (inputBase !== expectedBase || inputTone !== expectedTone) {
      return false;
    }
  }
  
  return true;
};

// Get color class for a tone
export const getToneColor = (tone) => {
  const colorMap = {
    1: 'text-red-600',
    2: 'text-orange-600',
    3: 'text-green-600',
    4: 'text-blue-600',
    5: 'text-gray-600',
  };
  return colorMap[tone] || 'text-gray-600';
};

// Split pinyin into syllables with tones for display
export const splitPinyinSyllables = (pinyin) => {
  const normalized = normalizeToNumbers(pinyin);
  return normalized.split(/\s+/).filter(s => s.length > 0);
};

