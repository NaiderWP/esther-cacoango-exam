// Text to Speech voice assistant for the lesson monologues and words
let activeUtterance: SpeechSynthesisUtterance | null = null;

export const speakText = (
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    lang?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onPause?: () => void;
    onResume?: () => void;
  }
) => {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Speech synthesis is not supported in this browser.');
    return;
  }

  // Cancel any ongoing speaking first
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options?.rate ?? 0.95; // Slightly slower for language learners (CEFR B1+)
  utterance.pitch = options?.pitch ?? 1.0;
  utterance.lang = options?.lang ?? 'en-GB'; // English accents preferred

  // Try to find a high-quality English voice
  if (window.speechSynthesis.getVoices) {
    const voices = window.speechSynthesis.getVoices();
    // Try to find British or American english
    const enVoice = voices.find(v => v.lang === utterance.lang) || 
                    voices.find(v => v.lang.startsWith('en-'));
    if (enVoice) {
      utterance.voice = enVoice;
    }
  }

  if (options?.onStart) utterance.onstart = options.onStart;
  if (options?.onEnd) utterance.onend = options.onEnd;
  
  activeUtterance = utterance;
  window.speechSynthesis.speak(utterance);
};

export const stopSpeaking = () => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
};

export const pauseSpeaking = () => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.pause();
  }
};

export const resumeSpeaking = () => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.resume();
  }
};

export const isSpeakingCurrently = (): boolean => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    return window.speechSynthesis.speaking;
  }
  return false;
};
