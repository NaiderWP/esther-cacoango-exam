export interface Speaker {
  id: 'zainab' | 'femi' | 'hanna' | 'adam';
  name: string;
  expression: string;
  avatarColor: string;
  difficultyClass: string; // 'easiest' | 'most difficult' etc for discussion
  description: string;
  quote: string;
  matchingLetter: string;
  transcript: string;
  accent: string;
  gender?: 'male' | 'female';
}

export interface MatchingTaskItem {
  id: string;
  speakerId: 'zainab' | 'femi' | 'hanna' | 'adam';
  speakerName: string;
  statement: string;
  letter: 'a' | 'b' | 'c' | 'd';
}

export interface VocabularyWord {
  word: string;
  definition: string;
  example: string;
  esTranslation: string;
}

export interface VocabularySentence {
  id: string;
  letter: string;
  sentenceBeforeBlank: string;
  sentenceAfterBlank: string;
  correctAnswer: string;
  fullSentence: string;
}

export interface QuizQuestion {
  id: string;
  speakerId: 'zainab' | 'femi' | 'hanna' | 'adam';
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface WelcomePlanIdea {
  id: string;
  title: string;
  description: string;
  category: 'buddy' | 'events' | 'cultural' | 'sports' | 'custom';
}

export interface WelcomePoster {
  title: string;
  selectedIdeas: WelcomePlanIdea[];
  theme: 'slate' | 'emerald' | 'amber' | 'rose' | 'indigo';
  creatorName: string;
}
