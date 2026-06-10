import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { BookOpen, AlertCircle, ArrowLeft, ArrowRight, Save, Volume2, HelpCircle, Check, X, RotateCcw, Plus, Trash } from 'lucide-react';
import { VOCABULARY_WORDS, VOCABULARY_SENTENCES } from '../../data';
import { speakText, stopSpeaking } from '../../utils/audioHelper';

interface InteractiveStickyNote {
  id: string;
  topic: string;
  text: string;
  author: string;
  color: string;
}

export default function VocabularyPage() {
  const [blankAnswers, setBlankAnswers] = useState<Record<string, string>>({
    a: '', b: '', c: '', d: '', e: '', f: '', g: '', h: '', i: '', j: '', k: '', l: '', m: '',
  });

  const [activeFlashcard, setActiveFlashcard] = useState(0);
  const [showSpanish, setShowSpanish] = useState(false);
  const [showGrading, setShowGrading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Discussion sticky notes state
  const [stickies, setStickies] = useState<InteractiveStickyNote[]>([]);
  const [newStickyText, setNewStickyText] = useState('');
  const [newStickyAuthor, setNewStickyAuthor] = useState('');
  const [newStickyTopic, setNewStickyTopic] = useState('Have you ever felt left out at school?');

  const STICKY_COLORS = [
    'bg-yellow-100 border-yellow-200 text-yellow-950',
    'bg-blue-100 border-blue-200 text-blue-950',
    'bg-green-100 border-green-200 text-green-950',
    'bg-purple-100 border-purple-200 text-purple-950',
    'bg-pink-100 border-pink-200 text-pink-950',
  ];

  useEffect(() => {
    // Load state
    const savedBlanks = localStorage.getItem('vocab_blanks');
    const savedStickies = localStorage.getItem('vocab_stickies');
    if (savedBlanks) setBlankAnswers(JSON.parse(savedBlanks));
    if (savedStickies) {
      setStickies(JSON.parse(savedStickies));
    } else {
      // Default placeholder sticky notes
      const defaults: InteractiveStickyNote[] = [
        {
          id: 's1',
          topic: 'Have you ever felt left out at school?',
          text: 'On my first day of primary school, I sat alone during lunch break. It was hard to find people to talk to, but later someone shared their cookies and we became good friends!',
          author: 'Example Student',
          color: 'bg-yellow-100 border-yellow-200 text-yellow-950',
        },
        {
          id: 's2',
          topic: 'Have you ever been friendly and welcoming to a new person?',
          text: 'Last semester a new student named Hugo joined our biology class from France. I invited him to sit next to me and showed him the campus. It was a big relief for him!',
          author: 'Lucia M.',
          color: 'bg-green-100 border-green-200 text-green-950',
        }
      ];
      setStickies(defaults);
    }
  }, []);

  const handleBlankSelect = (id: string, value: string) => {
    setBlankAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const speakVocab = (word: string) => {
    speakText(word, { lang: 'en-GB', rate: 0.85 });
  };

  const getVocabScore = () => {
    let score = 0;
    VOCABULARY_SENTENCES.forEach((s) => {
      if (blankAnswers[s.id] === s.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const handleAddSticky = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStickyText.trim()) return;

    const newNote: InteractiveStickyNote = {
      id: 'sticky_' + Date.now(),
      topic: newStickyTopic,
      text: newStickyText,
      author: newStickyAuthor.trim() || 'Anonymous',
      color: STICKY_COLORS[Math.floor(Math.random() * STICKY_COLORS.length)],
    };

    const updated = [newNote, ...stickies];
    setStickies(updated);
    localStorage.setItem('vocab_stickies', JSON.stringify(updated));
    setNewStickyText('');
    setNewStickyAuthor('');
  };

  const handleDeleteSticky = (id: string) => {
    const updated = stickies.filter(s => s.id !== id);
    setStickies(updated);
    localStorage.setItem('vocab_stickies', JSON.stringify(updated));
  };

  const handleSave = () => {
    localStorage.setItem('vocab_blanks', JSON.stringify(blankAnswers));
    localStorage.setItem('progress_vocabulary', 'true');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleResetBlanks = () => {
    const cleared = {
      a: '', b: '', c: '', d: '', e: '', f: '', g: '', h: '', i: '', j: '', k: '', l: '', m: '',
    };
    setBlankAnswers(cleared);
    localStorage.setItem('vocab_blanks', JSON.stringify(cleared));
    setShowGrading(false);
  };

  const handleNextPage = () => {
    handleSave();
    stopSpeaking();
    window.location.href = '/listening-2';
  };

  const handlePrevPage = () => {
    stopSpeaking();
    window.location.href = '/listening-1';
  };

  // Get only remaining available vocab words to guide students
  const usedWords = Object.values(blankAnswers).filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Title block */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold mb-4 border border-sky-100">
            <BookOpen className="h-4.5 w-4.5" />
            <span>STAGE 3 — Pre-teach Vocabulary</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display sm:text-4xl">
            Emotions & Characteristics
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Enhance your B1+ vocabulary by learning key terms about inclusion, physical setups, and unique personality traits.
          </p>
        </div>

        {/* Part 1: Interactive Flashcards */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-150 pb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                <span>📚</span>
                Interactive Vocabulary Reference Card
              </h3>
              <p className="text-xs text-slate-500 mt-1">Tap the speaker to hear British pronunciation. Use translation hints if needed.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSpanish(!showSpanish)}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-colors ${
                  showSpanish ? 'bg-sky-50 border-sky-200 text-sky-700' : 'bg-slate-100 border-transparent text-slate-750 hover:bg-slate-200'
                }`}
              >
                {showSpanish ? 'Hide Translation Hints' : 'Show Translation Hints (ES)'}
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Word side rail list selector */}
            <div className="md:col-span-1 border-r border-slate-100 pr-0 md:pr-4 max-h-80 overflow-y-auto no-scrollbar flex flex-row md:flex-col gap-1">
              {VOCABULARY_WORDS.map((vw, idx) => {
                const isSelected = activeFlashcard === idx;
                const isUsed = usedWords.includes(vw.word);
                return (
                  <button
                    key={vw.word}
                    onClick={() => setActiveFlashcard(idx)}
                    className={`text-left text-xs font-bold px-3 py-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer shrink-0 truncate sm:shrink ${
                      isSelected 
                        ? 'bg-sky-500 text-white shadow-sm' 
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{vw.word}</span>
                    {isUsed && !isSelected && (
                      <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Main Interactive card display */}
            <div id="flashcard-display" className="md:col-span-2 bg-gradient-to-tr from-slate-50 to-sky-50/10 border border-sky-100/45 p-6 rounded-2xl flex flex-col justify-between shadow-inner relative min-h-64 group">
              <div className="absolute top-3 right-4 font-mono text-[10px] text-slate-400 font-bold">
                {activeFlashcard + 1} of {VOCABULARY_WORDS.length}
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h4 className="text-2xl font-black tracking-tight text-slate-900 font-display">
                    {VOCABULARY_WORDS[activeFlashcard].word}
                  </h4>
                  <button
                    onClick={() => speakVocab(VOCABULARY_WORDS[activeFlashcard].word)}
                    title="Listen Pronunciation"
                    className="p-1.5 bg-sky-100 text-sky-700 hover:bg-sky-200 rounded-lg transition-colors cursor-pointer shadow-sm group-hover:scale-115"
                  >
                    <Volume2 className="h-4.5 w-4.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-4">
                  <strong>Definition:</strong> {VOCABULARY_WORDS[activeFlashcard].definition}
                </p>

                <div className="bg-white p-3 rounded-xl border border-sky-100/40 text-xs text-slate-705 italic font-sans shadow-sm leading-relaxed">
                  <strong>Example:</strong> "{VOCABULARY_WORDS[activeFlashcard].example}"
                </div>
              </div>

              {/* Translation panel */}
              {showSpanish && (
                <div className="mt-4 border-t border-sky-100/40 pt-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sky-500">Traducción al Español</span>
                  <span className="text-xs font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded">
                    {VOCABULARY_WORDS[activeFlashcard].esTranslation}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Part 2: Context Fill in the blanks sentences */}
        <div id="fill-in-blanks-board" className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 border-b border-slate-150 pb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">Sentence Completion Game</h3>
              <p className="text-xs text-slate-500 mt-1">Select the correct vocabulary word to complete each target sentence.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleResetBlanks}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 px-2.5 py-1.5 rounded-lg transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Answers</span>
              </button>
            </div>
          </div>

          {/* Interactive fill lines */}
          <div className="space-y-4 mb-6">
            {VOCABULARY_SENTENCES.map((fs) => {
              const currentVal = blankAnswers[fs.id];
              const isCorrect = currentVal === fs.correctAnswer;
              const hasAnswered = currentVal !== '';

              return (
                <div 
                  key={fs.id}
                  className={`p-3 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-3 transition-colors ${
                    showGrading 
                      ? isCorrect 
                        ? 'bg-emerald-50/50 border-emerald-250 text-emerald-950' 
                        : 'bg-rose-50/50 border-rose-250 text-rose-955'
                      : 'bg-slate-50/40 border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 flex-1 pr-2">
                    <span className="text-[11px] font-extrabold text-slate-400 font-mono select-none">
                      {fs.letter.toUpperCase()})
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-800">
                      {fs.sentenceBeforeBlank}
                      
                      {/* Interactive inline drop display select box */}
                      <select
                        value={currentVal}
                        onChange={(e) => handleBlankSelect(fs.id, e.target.value)}
                        className={`mx-1.5 inline-block text-xs font-extrabold focus:outline-none rounded px-2.5 py-1 border transition-all ${
                          showGrading 
                            ? isCorrect 
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
                              : 'bg-rose-100 text-rose-800 border-rose-300'
                            : currentVal !== ''
                            ? 'bg-sky-50 text-sky-850 border-sky-305 ring-1 ring-sky-200'
                            : 'bg-white text-slate-500 border-slate-300 hover:border-sky-400'
                        }`}
                      >
                        <option value="">-- select key --</option>
                        {VOCABULARY_WORDS.map((w) => (
                          <option key={w.word} value={w.word}>
                            {w.word}
                          </option>
                        ))}
                      </select>
                      
                      {fs.sentenceAfterBlank}
                    </p>
                  </div>

                  {/* Icon feedback indicators */}
                  {showGrading && hasAnswered && (
                    <div className="shrink-0 flex items-center gap-1.5 self-end md:self-auto text-xs font-bold">
                      {isCorrect ? (
                        <>
                          <Check className="h-4.5 w-4.5 text-emerald-600 border border-emerald-300 p-0.5 rounded-full bg-white" />
                          <span className="text-emerald-700">Correct</span>
                        </>
                      ) : (
                        <>
                          <X className="h-4.5 w-4.5 text-rose-600 border border-rose-300 p-0.5 rounded-full bg-white" />
                          <span className="text-rose-700">Incorrect! Right: "{fs.correctAnswer}"</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Correct grading widget */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-xs font-bold text-slate-800">Grade Your Vocabulary Sentences</p>
              <p className="text-[11px] text-slate-500">Check if you used words correctly in context.</p>
            </div>
            <button
              onClick={() => setShowGrading(!showGrading)}
              className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-extrabold hover:from-sky-600 hover:to-indigo-700 text-xs rounded-xl shadow-md transition-all cursor-pointer"
            >
              {showGrading ? 'Hide Score' : 'Calculate Vocabulary Score'}
            </button>
          </div>

          {showGrading && (
            <div className="mt-4 p-4 border border-indigo-150 bg-indigo-50/50 rounded-xl flex items-center gap-3">
              <span className="text-2xl animate-bounce">🏆</span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-650">Grading System</p>
                <p className="text-base font-black text-slate-900">
                  You scored {getVocabScore()}/13. Keep reading to build vocabulary!
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Part 3: Discussions board with Virtual Sticky Notes */}
        <div id="sticky-discussions" className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mb-8">
          <div className="border-b border-slate-150 pb-4 mb-6">
            <h3 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
              <span>📌</span>
              Digital Discussion Board — Share Your Stories
            </h3>
            <p className="text-xs text-slate-500 mt-1">Write your answers on digital sticky notes and pin them to the school board.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Creator form */}
            <form onSubmit={handleAddSticky} className="md:col-span-1 bg-slate-50/60 p-5 rounded-2xl border border-slate-100 flex flex-col gap-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-550 border-b border-slate-200 pb-1.5">
                Pin a New Sticky Note
              </h4>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Discussion Topic:</label>
                <select
                  value={newStickyTopic}
                  onChange={(e) => setNewStickyTopic(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-sky-500 font-medium"
                >
                  <option>Have you ever felt left out at school?</option>
                  <option>Have you ever felt out of place in a social situation?</option>
                  <option>Have you ever been friendly and welcoming to a new person?</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Story (in English):</label>
                <textarea
                  value={newStickyText}
                  onChange={(e) => setNewStickyText(e.target.value)}
                  placeholder="Tell your classmates your real or imagined experiences related to the topic..."
                  rows={4}
                  className="w-full bg-white border border-slate-200 focus:border-sky-500 rounded-lg p-3 text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-shadow"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Student Name / Signature:</label>
                <input
                  type="text"
                  value={newStickyAuthor}
                  onChange={(e) => setNewStickyAuthor(e.target.value)}
                  placeholder="e.g., Mia L."
                  className="w-full bg-white border border-slate-200 focus:border-sky-500 rounded-lg p-2 text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-slate-800 text-white hover:bg-slate-900 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Pin to Bulletin Board</span>
              </button>
            </form>

            {/* Sticky Notes grid display area */}
            <div className="md:col-span-2 bg-slate-100 p-6 rounded-2xl border border-slate-205 min-h-80 shadow-inner grid gap-4 grid-cols-1 sm:grid-cols-2 overflow-y-auto no-scrollbar relative max-h-120">
              {stickies.length === 0 ? (
                <div className="col-span-2 flex flex-col items-center justify-center py-12 text-slate-400 text-xs text-center border-2 border-dashed border-slate-200 bg-slate-50 rounded-xl">
                  <span>No sticky notes current on board.</span>
                  <span>Be the first to share your story!</span>
                </div>
              ) : (
                stickies.map((s) => (
                  <div
                    key={s.id}
                    className={`${s.color} p-4 rounded-xl shadow-md border flex flex-col justify-between hover:scale-101 hover:shadow-lg transition-transform relative rotate-1`}
                  >
                    {/* Mock push-pin */}
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-rose-500 border border-rose-600 shadow-sm z-10 opacity-70" />

                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-slate-450 block border-b border-black/5 pb-1 mb-2 leading-none">
                        Topic: {s.topic.split('?')[0] + '?'}
                      </span>
                      <p className="text-xs italic font-sans leading-relaxed text-slate-900 pr-1.5 break-words">
                        "{s.text}"
                      </p>
                    </div>

                    <div className="mt-3 flex justify-between items-center border-t border-black/5 pt-1.5">
                      <span className="text-[10px] font-black text-slate-650">
                        — {s.author}
                      </span>
                      {s.id.startsWith('sticky_') && (
                        <button
                          onClick={() => handleDeleteSticky(s.id)}
                          className="p-1 hover:text-rose-600 text-slate-400 rounded transition-colors"
                          title="Remove sticky note"
                        >
                          <Trash className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* page footer actions navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm">
          <button
            onClick={handlePrevPage}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-xl transition-colors shrink-0 animate-fade-in"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Stage 2 (Matching)</span>
          </button>

          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden md:inline">
            Stage 3 of 6 Completed
          </span>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleSave}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs rounded-xl transition-all"
            >
              <Save className="h-4 w-4" />
              <span>{isSaved ? 'Saved!' : 'Save Progress'}</span>
            </button>
            <button
              onClick={handleNextPage}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:from-sky-600 hover:to-indigo-700 font-extrabold text-xs rounded-xl shadow-md cursor-pointer transition-all"
            >
              <span>Stage 4: Multiple-Choice Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
