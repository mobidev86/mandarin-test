import {
  normalizeToNumbers,
  normalizeToDiacritics,
  comparePinyin,
  extractTone,
} from '../pinyin';

describe('Pinyin Utilities', () => {
  describe('normalizeToNumbers', () => {
    test('should convert diacritics to tone numbers', () => {
      expect(normalizeToNumbers('nǐ')).toBe('ni3');
      expect(normalizeToNumbers('hǎo')).toBe('hao3');
      expect(normalizeToNumbers('nǐ hǎo')).toBe('ni3 hao3');
    });

    test('should preserve already normalized pinyin', () => {
      expect(normalizeToNumbers('ni3')).toBe('ni3');
      expect(normalizeToNumbers('ni3 hao3')).toBe('ni3 hao3');
    });

    test('should handle multiple tones', () => {
      expect(normalizeToNumbers('zhōng guó')).toBe('zhong1 guo2');
      expect(normalizeToNumbers('xué xí')).toBe('xue2 xi2');
    });
  });

  describe('normalizeToDiacritics', () => {
    test('should convert tone numbers to diacritics', () => {
      expect(normalizeToDiacritics('ni3')).toBe('nǐ');
      expect(normalizeToDiacritics('hao3')).toBe('hǎo');
      expect(normalizeToDiacritics('ni3 hao3')).toBe('nǐ hǎo');
    });
  });

  describe('extractTone', () => {
    test('should extract tone from number format', () => {
      expect(extractTone('ni3')).toBe(3);
      expect(extractTone('hao3')).toBe(3);
      expect(extractTone('zhong1')).toBe(1);
    });

    test('should extract tone from diacritic format', () => {
      expect(extractTone('nǐ')).toBe(3);
      expect(extractTone('hǎo')).toBe(3);
      expect(extractTone('zhōng')).toBe(1);
    });

    test('should return 5 for neutral tone', () => {
      expect(extractTone('xie5')).toBe(5);
    });
  });

  describe('comparePinyin', () => {
    test('should match identical pinyin', () => {
      expect(comparePinyin('ni3 hao3', 'ni3 hao3')).toBe(true);
      expect(comparePinyin('nǐ hǎo', 'nǐ hǎo')).toBe(true);
    });

    test('should match diacritic and number formats', () => {
      expect(comparePinyin('ni3 hao3', 'nǐ hǎo')).toBe(true);
      expect(comparePinyin('nǐ hǎo', 'ni3 hao3')).toBe(true);
    });

    test('should reject wrong tones', () => {
      expect(comparePinyin('ni1 hao3', 'ni3 hao3')).toBe(false);
      expect(comparePinyin('ni3 hao1', 'ni3 hao3')).toBe(false);
    });

    test('should reject wrong base syllables', () => {
      expect(comparePinyin('na3 hao3', 'ni3 hao3')).toBe(false);
      expect(comparePinyin('ni3 hao3', 'ni3 hao4')).toBe(false);
    });

    test('should handle case insensitivity', () => {
      expect(comparePinyin('NI3 HAO3', 'ni3 hao3')).toBe(true);
      expect(comparePinyin('Nǐ Hǎo', 'ni3 hao3')).toBe(true);
    });

    test('should handle extra spaces', () => {
      expect(comparePinyin('  ni3 hao3  ', 'ni3 hao3')).toBe(true);
      expect(comparePinyin('ni3  hao3', 'ni3 hao3')).toBe(true);
    });

    test('should reject wrong number of syllables', () => {
      expect(comparePinyin('ni3', 'ni3 hao3')).toBe(false);
      expect(comparePinyin('ni3 hao3', 'ni3')).toBe(false);
    });
  });
});

