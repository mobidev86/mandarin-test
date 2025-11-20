// Preloaded vocabulary dataset with initial SRS state
export const VOCAB_DATA = [
  { id: 1, character: '你', pinyin: 'ni3', english: 'you', hskLevel: 'HSK1' },
  { id: 2, character: '好', pinyin: 'hao3', english: 'good', hskLevel: 'HSK1' },
  { id: 3, character: '不', pinyin: 'bu4', english: 'not', hskLevel: 'HSK1' },
  { id: 4, character: '一', pinyin: 'yi1', english: 'one', hskLevel: 'HSK1' },
  { id: 5, character: '中国', pinyin: 'zhong1 guo2', english: 'China', hskLevel: 'HSK1' },
  { id: 6, character: '学习', pinyin: 'xue2 xi2', english: 'study', hskLevel: 'HSK1' },
  { id: 7, character: '你好', pinyin: 'ni3 hao3', english: 'hello', hskLevel: 'HSK1' },
  { id: 8, character: '谢谢', pinyin: 'xie4 xie5', english: 'thanks', hskLevel: 'HSK1' },
  { id: 9, character: '对', pinyin: 'dui4', english: 'correct', hskLevel: 'HSK1' },
  { id: 10, character: '不对', pinyin: 'bu4 dui4', english: 'incorrect', hskLevel: 'HSK1' },
  { id: 11, character: '一样', pinyin: 'yi2 yang4', english: 'same', hskLevel: 'HSK2' },
  { id: 12, character: '一般', pinyin: 'yi4 ban1', english: 'ordinary', hskLevel: 'HSK2' },
  { id: 13, character: '老师', pinyin: 'lao3 shi1', english: 'teacher', hskLevel: 'HSK1' },
  { id: 14, character: '学生', pinyin: 'xue2 sheng1', english: 'student', hskLevel: 'HSK1' },
  { id: 15, character: '中国人', pinyin: 'zhong1 guo2 ren2', english: 'Chinese person', hskLevel: 'HSK1' },
  { id: 16, character: '汉字', pinyin: 'han4 zi4', english: 'Chinese character', hskLevel: 'HSK2' },
  { id: 17, character: '北京', pinyin: 'bei3 jing1', english: 'Beijing', hskLevel: 'HSK1' },
  { id: 18, character: '上海', pinyin: 'shang4 hai3', english: 'Shanghai', hskLevel: 'HSK1' },
  { id: 19, character: '很好', pinyin: 'hen3 hao3', english: 'very good', hskLevel: 'HSK1' },
  { id: 20, character: '没有', pinyin: 'mei2 you3', english: 'not have', hskLevel: 'HSK1' },
];

// Initialize cards with SRS state
export const initializeCards = () => {
  return VOCAB_DATA.map(card => ({
    ...card,
    ease: 2.5,
    interval: 1,
    nextReviewAt: Date.now(),
  }));
};

