import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import LessonAudioPlayer from '../../components/LessonAudioPlayer';
import { Headphones, Play, Pause, Square, AlertCircle, ArrowLeft, ArrowRight, Save, MessageSquareOff, MessageSquarePlus } from 'lucide-react';
import { SPEAKERS, MATCHING_ITEMS } from '../../data';
import { speakText, stopSpeaking, isSpeakingCurrently } from '../../utils/audioHelper';

export default function ListeningOnePage() {
  const [selectedMatches, setSelectedMatches] = useState<Record<string, string>>({
    zainab: '',
    femi: '',
    hanna: '',
    adam: '',
  });
  
  const [adviceInputs, setAdviceInputs] = useState<Record<string, string>>({
    zainab: '',
    femi: '',
    hanna: '',
    adam: '',
  });

  const [easiestSpeaker, setEasiestSpeaker] = useState('');
  const [mostDifficultSpeaker, setMostDifficultSpeaker] = useState('');

  const [activeVoiceSpeaker, setActiveVoiceSpeaker] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [showTranscript, setShowTranscript] = useState<Record<string, boolean>>({
    zainab: false,
    femi: false,
    hanna: false,
    adam: false,
  });

  const [showGrading, setShowGrading] = useState(false);

  useEffect(() => {
    // Load previously saved responses
    const savedMatches = localStorage.getItem('listening1_matches');
    const savedAdvice = localStorage.getItem('listening1_advice');
    const savedEasiest = localStorage.getItem('listening1_easiest');
    const savedDifficult = localStorage.getItem('listening1_difficult');
    
    if (savedMatches) setSelectedMatches(JSON.parse(savedMatches));
    if (savedAdvice) setAdviceInputs(JSON.parse(savedAdvice));
    if (savedEasiest) setEasiestSpeaker(savedEasiest);
    if (savedDifficult) setMostDifficultSpeaker(savedDifficult);
  }, []);

  const handleMatchSelect = (speakerId: string, value: string) => {
    setSelectedMatches((prev) => ({ ...prev, [speakerId]: value }));
  };

  const handleAdviceChange = (speakerId: string, val: string) => {
    setAdviceInputs((prev) => ({ ...prev, [speakerId]: val }));
  };

  const toggleVoicePlay = (speakerId: string, text: string) => {
    if (activeVoiceSpeaker === speakerId) {
      stopSpeaking();
      setActiveVoiceSpeaker(null);
    } else {
      setActiveVoiceSpeaker(speakerId);
      const speakerData = SPEAKERS.find(s => s.id === speakerId);
      speakText(text, {
        lang: speakerId === 'zainab' ? 'en-US' : speakerId === 'femi' ? 'en-NG' : 'en-GB',
        gender: speakerData?.gender,
        onEnd: () => setActiveVoiceSpeaker(null),
        onStart: () => setActiveVoiceSpeaker(speakerId),
      });
    }
  };

  const toggleTranscript = (speakerId: string) => {
    setShowTranscript((prev) => ({ ...prev, [speakerId]: !prev[speakerId] }));
  };

  // Option dictionary for matching:
  const MATCH_OPTIONS = [
    { key: 'a', label: 'a) "I hope things will get better, but right now it just feels lonely, to be honest."' },
    { key: 'b', label: 'b) "The absolute worst part is during lunch breaks. I always end up sitting alone, pretending to be busy on my phone."' },
    { key: 'c', label: 'c) "I didn\'t speak English very well, and everything was new and strange."' },
    { key: 'd', label: 'd) "The teachers were really welcoming, and they have this buddy system."' },
  ];

  const correctAnswers: Record<string, string> = {
    zainab: 'c',
    femi: 'a',
    hanna: 'd',
    adam: 'b',
  };

  const getMatchScore = () => {
    let score = 0;
    Object.keys(correctAnswers).forEach((speakerId) => {
      if (selectedMatches[speakerId] === correctAnswers[speakerId]) {
        score++;
      }
    });
    return score;
  };

  const handleSave = () => {
    localStorage.setItem('listening1_matches', JSON.stringify(selectedMatches));
    localStorage.setItem('listening1_advice', JSON.stringify(adviceInputs));
    localStorage.setItem('listening1_easiest', easiestSpeaker);
    localStorage.setItem('listening1_difficult', mostDifficultSpeaker);
    localStorage.setItem('progress_listening1', 'true');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleNextPage = () => {
    handleSave();
    stopSpeaking();
    window.location.href = '/vocabulary';
  };

  const handlePrevPage = () => {
    stopSpeaking();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Title area */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold mb-4 border border-sky-100">
            <Headphones className="h-4.5 w-4.5" />
            <span>STAGE 2 — Listening Part 1</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display sm:text-4xl">
            Meet the Teenagers
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Listen to four teenagers share their real experiences starting new schools. Listen closely to understand their feelings and match statements.
          </p>
        </div>

        {/* Instructions banner */}
        <div className="bg-sky-50 border-l-4 border-sky-500 p-4 rounded-r-xl mb-8 shadow-sm">
          <h3 className="font-bold text-sky-900 text-sm flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-sky-600" />
            Listening Activity Instructions:
          </h3>
          <p className="text-sky-800 text-xs mt-1 leading-relaxed">
            1. Listen to the complete tracks using the <strong>Classroom Recorded Listening Track</strong> player below, or trigger individual recordings.<br />
            2. Match each speaker below to what they said (quotes a to d).<br />
            3. Answer the subsequent discussion questions and write counsel for each student!
          </p>
        </div>

        {/* Master Audio Track Player */}
        <LessonAudioPlayer />

        {/* Dynamic Speaker Cards Player Deck */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {SPEAKERS.map((speaker) => {
            const isPlaying = activeVoiceSpeaker === speaker.id;
            const hasDraftAdvice = adviceInputs[speaker.id].trim().length > 0;

            return (
              <div 
                key={speaker.id} 
                id={`player-${speaker.id}`}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`h-12 w-12 rounded-2xl ${speaker.avatarColor} text-white font-extrabold flex items-center justify-center text-lg shadow-sm border border-white/20 select-none overflow-hidden relative`}>
                        <img 
                          src={`/${speaker.id}.png`} 
                          className="absolute inset-0 h-full w-full object-cover" 
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          alt={speaker.name}
                        />
                        <span className="relative z-10">{speaker.name[0]}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-base">{speaker.name}</h3>
                        <span className="text-[10px] text-slate-400 font-bold bg-slate-50 px-2 py-0.5 rounded border border-slate-100 uppercase tracking-widest">{speaker.expression}</span>
                      </div>
                    </div>
                    
                    {/* Speaker specific language help */}
                    <div className="text-right">
                      <span className="inline-block text-[11px] font-semibold text-sky-600 bg-sky-50 border border-sky-100 rounded-full px-2.5 py-0.5">
                        Difficulty: {speaker.difficultyClass}
                      </span>
                    </div>
                  </div>

                  {/* Audio trigger toolbar */}
                  <div className="flex flex-wrap gap-2 mb-4 bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <button
                      onClick={() => toggleVoicePlay(speaker.id, speaker.transcript)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold shadow-sm transition-all cursor-pointer ${
                        isPlaying 
                          ? 'bg-rose-500 text-white hover:bg-rose-600' 
                          : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-100'
                      }`}
                    >
                      {isPlaying ? <Square className="h-3.5 w-3.5 animate-pulse" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{isPlaying ? 'Stop Voice' : 'Listen Monologue 🗣️'}</span>
                    </button>
                    
                    <button
                      onClick={() => toggleTranscript(speaker.id)}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 bg-white text-sky-700 hover:bg-sky-50 border border-sky-100 rounded-lg text-xs font-bold transition-colors"
                    >
                      {showTranscript[speaker.id] ? 'Hide Transcript' : 'Show Transcript 📝'}
                    </button>
                  </div>

                  {/* Reactive transcript block */}
                  {showTranscript[speaker.id] && (
                    <div className="bg-sky-50/50 border border-sky-100 p-4 rounded-xl text-xs text-sky-950 italic mb-4 leading-relaxed font-sans relative">
                      <div className="absolute top-1.5 right-2 text-[10px] uppercase font-extrabold tracking-widest text-sky-400">Transcript</div>
                      "{speaker.transcript}"
                    </div>
                  )}

                  {/* Mini-Matching drop list */}
                  <div className="mb-4">
                    <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                      Matching speech bubble:
                    </label>
                    <select
                      value={selectedMatches[speaker.id]}
                      onChange={(e) => handleMatchSelect(speaker.id, e.target.value)}
                      className="w-full bg-slate-55 border border-slate-200 focus:border-sky-500 rounded-xl p-2.5 text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors"
                    >
                      <option value="">-- Choose what {speaker.name} says --</option>
                      {MATCH_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* advice input */}
                <div className="border-t border-slate-100 pt-4 mt-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center justify-between">
                    <span>Advice for {speaker.name}:</span>
                    {hasDraftAdvice && <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-black uppercase">Drafted</span>}
                  </label>
                  <textarea
                    value={adviceInputs[speaker.id]}
                    onChange={(e) => handleAdviceChange(speaker.id, e.target.value)}
                    placeholder={`Write 1 piece of friendly advice you would give to ${speaker.name}...`}
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-100 focus:bg-white focus:border-sky-500 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Global matching submission feedback */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">Check Your Matching Answers</h3>
              <p className="text-xs text-slate-500 mt-1">Review your answers for accuracy against the lesson transcript.</p>
            </div>
            <button
              onClick={() => setShowGrading(!showGrading)}
              className="px-5 py-2.5 bg-sky-100 text-sky-700 hover:bg-sky-200 text-xs font-extrabold rounded-xl transition-all cursor-pointer"
            >
              {showGrading ? 'Hide Feedback' : 'Check Answers & Grade'}
            </button>
          </div>

          {showGrading && (
            <div className="mt-6 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-4">
                <div className="text-2xl">📊</div>
                <div>
                  <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Matching Score</div>
                  <div className="text-xl font-black text-slate-900 font-display">
                    {getMatchScore()}/4 Matches Correct
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {SPEAKERS.map((speaker) => {
                  const userAnswer = selectedMatches[speaker.id];
                  const isCorrect = userAnswer === correctAnswers[speaker.id];
                  return (
                    <div 
                      key={speaker.id} 
                      className={`g-white border rounded-xl p-3 flex items-center justify-between text-xs ${
                        userAnswer === '' 
                          ? 'border-gray-200 bg-gray-50' 
                          : isCorrect 
                          ? 'border-emerald-200 bg-emerald-50/50 text-emerald-950' 
                          : 'border-rose-200 bg-rose-50/50 text-rose-950'
                      }`}
                    >
                      <div>
                        <strong>{speaker.name}:</strong> Chosen Option:{' '}
                        {userAnswer ? `(${userAnswer})` : 'None'}
                      </div>
                      <div className="font-bold">
                        {userAnswer === '' ? (
                          <span className="text-gray-400">Not Answered</span>
                        ) : isCorrect ? (
                          <span className="text-emerald-600">Correct! Match ({correctAnswers[speaker.id]})</span>
                        ) : (
                          <span className="text-rose-600">Incorrect! Got ({userAnswer}), expected ({correctAnswers[speaker.id]})</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Comparison discussion block */}
        <div id="comparison-discussion" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
          <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
            <span>🤔</span>
            Comparative Discussion Questions
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                1. Which of the four students do you think is having the EASIEST time? Why?
              </label>
              <select
                value={easiestSpeaker}
                onChange={(e) => setEasiestSpeaker(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 focus:bg-white focus:border-sky-500 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none transition-colors"
              >
                <option value="">-- Choose one --</option>
                <option value="zainab">Zainab - Language difficulties but likes Math</option>
                <option value="femi">Femi - Left out by classmates with friendship groups</option>
                <option value="hanna">Hanna - Welcomed, has a warm buddy system</option>
                <option value="adam">Adam - Alone, stared at, looks on phone</option>
              </select>
              {easiestSpeaker === 'hanna' && (
                <p className="text-[11px] text-emerald-600 font-medium mt-1.5 pl-1 italic">
                  ✓ Great observation! Hanna received buddy support and felt welcomed overall, which gives her the easiest start.
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                2. Which student is having the MOST DIFFICULT time? Why?
              </label>
              <select
                value={mostDifficultSpeaker}
                onChange={(e) => setMostDifficultSpeaker(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 focus:bg-white focus:border-sky-500 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none transition-colors"
              >
                <option value="">-- Choose one --</option>
                <option value="zainab">Zainab - Language gaps, finds math same everywhere</option>
                <option value="femi">Femi - Excluded, lonely discussions about shared jokes</option>
                <option value="hanna">Hanna - Buddy helped but jokes are still difficult</option>
                <option value="adam">Adam - Stared at, retreated to phone because of judges</option>
              </select>
              {(mostDifficultSpeaker === 'femi' || mostDifficultSpeaker === 'adam') && (
                <p className="text-[11px] text-amber-600 font-medium mt-1.5 pl-1 italic">
                  ✓ Logical argument! Both Femi and Adam feel socially isolated, judged, or excluded, making their experiences tough.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* page footer actions navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm">
          <button
            onClick={handlePrevPage}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-xl transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Stage 1</span>
          </button>

          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden md:inline">
            Stage 2 of 6 Completed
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
              <span>Activity 3: Pre-teach Vocabulary</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
