// Text to Speech voice assistant for the lesson monologues and words
let activeUtterance: SpeechSynthesisUtterance | null = null;

export const speakText = (
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    lang?: string;
    gender?: 'male' | 'female';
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

  // Try to find a high-quality English voice matching the requested gender if specified
  if (window.speechSynthesis.getVoices) {
    const voices = window.speechSynthesis.getVoices();
    const targetLang = utterance.lang.toLowerCase();
    
    // Filter by language first
    let langVoices = voices.filter(v => v.lang.toLowerCase() === targetLang || v.lang.toLowerCase().startsWith(targetLang.split('-')[0]));
    if (langVoices.length === 0) {
      langVoices = voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    }
    if (langVoices.length === 0) {
      langVoices = voices;
    }

    if (langVoices.length > 0) {
      let chosenVoice = langVoices[0];
      
      if (options?.gender) {
        const isFemaleRequested = options.gender === 'female';
        
        // Define known female / male indicators
        const femaleIndicators = ['samantha', 'zira', 'hazel', 'susan', 'tessa', 'moira', 'victoria', 'karen', 'fiona', 'veena', 'melina', 'elsa', 'natural female', 'female', 'woman', 'girl', 'curie', 'siri', 'amelia', 'charlotte', 'emily', 'isabella', 'clara', 'google uk english female', 'google us english female'];
        const maleIndicators = ['david', 'mark', 'george', 'daniel', 'ravi', 'richard', 'sean', 'james', 'thomas', 'robert', 'paul', 'charles', 'google uk english male', 'google us english male', 'natural male', 'male', 'man', 'boy', 'guy', 'stephen', 'microsoft david', 'microsoft mark'];

        const matchedGenderVoices = langVoices.filter(v => {
          const nameLower = v.name.toLowerCase();
          if (isFemaleRequested) {
            // Check if name has female indicators, and doesn't match male ones to be safe
            const hasFemale = femaleIndicators.some(ind => nameLower.includes(ind));
            const hasMale = maleIndicators.some(ind => nameLower.includes(ind));
            return hasFemale || (!hasMale && nameLower.includes('female'));
          } else {
            const hasMale = maleIndicators.some(ind => nameLower.includes(ind));
            const hasFemale = femaleIndicators.some(ind => nameLower.includes(ind));
            return hasMale || (!hasFemale && nameLower.includes('male'));
          }
        });

        if (matchedGenderVoices.length > 0) {
          // Prefer voices matching the specific country code first if available
          const exactCountryMatch = matchedGenderVoices.find(v => v.lang.toLowerCase() === targetLang);
          chosenVoice = exactCountryMatch || matchedGenderVoices[0];
        } else {
          // If no gender voice matches, fallback to exact language matches
          const exactCountryMatch = langVoices.find(v => v.lang.toLowerCase() === targetLang);
          chosenVoice = exactCountryMatch || langVoices[0];
        }
      } else {
        const exactCountryMatch = langVoices.find(v => v.lang.toLowerCase() === targetLang);
        chosenVoice = exactCountryMatch || langVoices[0];
      }

      utterance.voice = chosenVoice;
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
