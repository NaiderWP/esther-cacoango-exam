import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import LessonAudioPlayer from '../../components/LessonAudioPlayer';
import { CheckSquare, ArrowLeft, ArrowRight, Save, Play, Square, Volume2, Check, X, Award, Smile } from 'lucide-react';
import { SPEAKERS, QUIZ_QUESTIONS } from '../../data';
import { speakText, stopSpeaking } from '../../utils/audioHelper';

export default function ListeningTwoPage() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, boolean>>({});
  const [activeSpeakerVoice, setActiveSpeakerVoice] = useState<string | null>(null);
  
  const [studentName, setStudentName] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  useEffect(() => {
    // Load previously saved answers to support sessions
    const savedAnswers = localStorage.getItem('listening2_answers');
    const savedSubmitted = localStorage.getItem('listening2_submitted');
    const nameData = localStorage.getItem('student_name') || '';
    
    if (savedAnswers) setSelectedAnswers(JSON.parse(savedAnswers));
    if (savedSubmitted) setSubmittedAnswers(JSON.parse(savedSubmitted));
    setStudentName(nameData);
  }, []);

  const handleOptionSelect = (questionId: string, optionIdx: number) => {
    if (submittedAnswers[questionId]) return; // Stop if already graded
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleConfirmAnswer = (questionId: string) => {
    setSubmittedAnswers((prev) => ({ ...prev, [questionId]: true }));
    
    // Save to localStorage immediately
    localStorage.setItem('listening2_answers', JSON.stringify({ ...selectedAnswers, [questionId]: selectedAnswers[questionId] }));
    localStorage.setItem('listening2_submitted', JSON.stringify({ ...submittedAnswers, [questionId]: true }));

    // Auto complete quiz if we are on the last question of 12!
    if (currentQuestionIndex === QUIZ_QUESTIONS.length - 1) {
      setQuizCompleted(true);
      localStorage.setItem('progress_listening2', 'true');
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
      localStorage.setItem('progress_listening2', 'true');
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const playSpeakerAudio = (speakerId: string) => {
    const speakerObj = SPEAKERS.find(s => s.id === speakerId);
    if (!speakerObj) return;

    if (activeSpeakerVoice === speakerId) {
      stopSpeaking();
      setActiveSpeakerVoice(null);
    } else {
      setActiveSpeakerVoice(speakerId);
      speakText(speakerObj.transcript, {
        lang: speakerId === 'zainab' ? 'en-US' : speakerId === 'femi' ? 'en-NG' : 'en-GB',
        gender: speakerObj.gender,
        onEnd: () => setActiveSpeakerVoice(null),
        onStart: () => setActiveSpeakerVoice(speakerId),
      });
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmittedAnswers({});
    setCurrentQuestionIndex(0);
    setQuizCompleted(false);
    localStorage.removeItem('listening2_answers');
    localStorage.removeItem('listening2_submitted');
    localStorage.removeItem('progress_listening2');
    stopSpeaking();
  };

  const handleSaveName = (nameVal: string) => {
    setStudentName(nameVal);
    localStorage.setItem('student_name', nameVal);
  };

  const handleSave = () => {
    localStorage.setItem('listening2_answers', JSON.stringify(selectedAnswers));
    localStorage.setItem('listening2_submitted', JSON.stringify(submittedAnswers));
    localStorage.setItem('progress_listening2', 'true');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleNextPage = () => {
    handleSave();
    stopSpeaking();
    window.location.href = '/welcome-plan';
  };

  const handlePrevPage = () => {
    stopSpeaking();
    window.location.href = '/vocabulary';
  };

  // Calculating quiz scores
  const getQuizScoreStats = () => {
    let correct = 0;
    let attempted = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      const idxSelected = selectedAnswers[q.id];
      if (idxSelected !== undefined) {
        attempted++;
        if (idxSelected === q.correctAnswerIndex) {
          correct++;
        }
      }
    });
    const percentage = QUIZ_QUESTIONS.length === 0 ? 0 : Math.round((correct / QUIZ_QUESTIONS.length) * 100);
    return { correct, total: QUIZ_QUESTIONS.length, attempted, percentage };
  };

  const currentQ = QUIZ_QUESTIONS[currentQuestionIndex];
  const speakerOfQ = SPEAKERS.find((s) => s.id === currentQ.speakerId) || SPEAKERS[0];
  const chosenOptIndex = selectedAnswers[currentQ.id];
  const isQuestionGraded = submittedAnswers[currentQ.id];
  const isChosenCorrect = chosenOptIndex === currentQ.correctAnswerIndex;

  const stats = getQuizScoreStats();

  // Dynamic trophy band
  let awardTitle = 'Welcomer Buddy';
  let awardBadge = '🤝';
  let awardDesc = 'Great job! You listened to the teenagers carefully and understood their basic school struggles.';
  if (stats.percentage >= 85) {
    awardTitle = 'Inclusion Champion';
    awardBadge = '🏆';
    awardDesc = 'Outstanding! You showed deep empathy, perfect CEFR listening skills, and a flawless understanding of our students\' monologues!';
  } else if (stats.percentage >= 60) {
    awardTitle = 'Empathetic Listener';
    awardBadge = '⭐';
    awardDesc = 'Excellent! You have solid listening comprehension and a clear heart for student inclusion traits.';
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
        {/* Title stage header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold mb-4 border border-sky-100">
            <CheckSquare className="h-4.5 w-4.5" />
            <span>STAGE 4 — Listening Part 2</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display sm:text-4xl">
            Detailed Comprehension Quiz
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Let\'s check your listening comprehension detailed details with multiple-choice questions for each student speaker.
          </p>
        </div>

        {/* Name input card */}
        {!quizCompleted && (
          <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="text-xl">🎓</span>
              <div className="w-full">
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Student Name (for Diploma):</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => handleSaveName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-sky-300 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 transition-colors focus:outline-none"
                />
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <div className="text-xs font-bold text-slate-500">
                Correct: <span className="text-sky-600 font-black">{stats.correct}</span> / {stats.total}
              </div>
              <div className="h-2 w-20 bg-slate-100 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full transition-all duration-300" style={{ width: `${(stats.attempted / stats.total) * 100}%` }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Quiz Canvas */}
        {!quizCompleted && <LessonAudioPlayer />}

        {!quizCompleted ? (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mb-8">
            {/* Header: current speaker profile bar */}
            <div className={`p-6 border-b border-slate-100 flex items-center justify-between gap-4 text-white bg-gradient-to-r from-sky-600 to-indigo-700`}>
              <div className="flex items-center gap-4">
                <div className={`h-11 w-11 rounded-xl bg-white/10 text-white font-extrabold flex items-center justify-center text-sm shadow-inner border border-white/20 select-none overflow-hidden relative`}>
                  <img 
                    src={`/${speakerOfQ.id}.png`} 
                    className="absolute inset-0 h-full w-full object-cover" 
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    alt={speakerOfQ.name}
                  />
                  <span className="relative z-10">{speakerOfQ.name[0]}</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide uppercase text-sky-200 font-sans">
                    COMPREHENSION — SPEAKER {currentQuestionIndex < 3 ? '1' : currentQuestionIndex < 6 ? '2' : currentQuestionIndex < 9 ? '3' : '4'}: {speakerOfQ.name}
                  </h3>
                  <h4 className="text-lg font-black text-white font-display">
                    {speakerOfQ.name}'s Monologue
                  </h4>
                </div>
              </div>

              {/* Speaker TTS trigger */}
              <button
                onClick={() => playSpeakerAudio(speakerOfQ.id)}
                className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeSpeakerVoice === speakerOfQ.id 
                    ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-md animate-pulse' 
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                }`}
              >
                {activeSpeakerVoice === speakerOfQ.id ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span className="hidden sm:inline">{activeSpeakerVoice === speakerOfQ.id ? 'Stop Voice' : 'Listen Again 🗣️'}</span>
              </button>
            </div>

            {/* Question description */}
            <div className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-8 w-8 rounded-full bg-sky-50 text-sky-600 font-bold flex items-center justify-center text-xs shrink-0 select-none">
                  Q{currentQuestionIndex + 1}
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-relaxed font-sans mt-0.5">
                  {currentQ.question}
                </h3>
              </div>

              {/* Options lists layout */}
              <div id="options-deck" className="space-y-3 mb-6">
                {currentQ.options.map((opt, oIdx) => {
                  const isSelected = chosenOptIndex === oIdx;
                  const isCorrectAnswer = oIdx === currentQ.correctAnswerIndex;
                  
                  let optionClass = 'border-slate-100 hover:bg-slate-50/50 text-slate-705';
                  if (isSelected) {
                    optionClass = 'border-sky-500 bg-sky-50/40 text-sky-950 shadow-sm ring-1 ring-sky-300';
                  }

                  if (isQuestionGraded) {
                    if (isCorrectAnswer) {
                      optionClass = 'border-emerald-500 bg-emerald-50/60 text-emerald-950 font-semibold ring-1 ring-emerald-300';
                    } else if (isSelected) {
                      optionClass = 'border-rose-500 bg-rose-50/60 text-rose-950 ring-1 ring-rose-300';
                    } else {
                      optionClass = 'border-slate-100/50 bg-slate-50/20 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      id={`option-${oIdx}`}
                      onClick={() => handleOptionSelect(currentQ.id, oIdx)}
                      disabled={isQuestionGraded}
                      className={`w-full text-left p-4 rounded-xl border flex items-start gap-3 transition-all duration-200 ${optionClass} ${!isQuestionGraded ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <span className={`h-5 w-5 rounded-md border text-[11px] font-black flex items-center justify-center shrink-0 self-center select-none ${
                        isQuestionGraded && isCorrectAnswer
                          ? 'bg-emerald-500 text-white border-transparent'
                          : isQuestionGraded && isSelected
                          ? 'bg-rose-500 text-white border-transparent'
                          : isSelected
                          ? 'bg-sky-500 text-white border-transparent'
                          : 'border-slate-350 bg-white'
                      }`}>
                        {String.fromCharCode(97 + oIdx).toUpperCase()}
                      </span>
                      <span className="text-xs sm:text-sm">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Immediate explanation/graded card */}
              {isQuestionGraded && (
                <div className={`p-4 rounded-xl mb-6 flex items-start gap-3 border ${
                  isChosenCorrect ? 'bg-emerald-50/55 border-emerald-100 text-emerald-950' : 'bg-rose-50/55 border-rose-100 text-rose-955'
                }`}>
                  <span className="text-2xl mt-0.5">{isChosenCorrect ? '🎉' : '💡'}</span>
                  <div>
                    <h4 className="font-extrabold text-xs">
                      {isChosenCorrect ? 'Spot On! That is correct.' : 'Incorrect Response'}
                    </h4>
                    <p className="text-xs leading-relaxed mt-1 font-sans opacity-90">
                      <strong>Explanation:</strong> {currentQ.explanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Progress dots bar */}
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-[50%] py-1">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const isPassed = submittedAnswers[q.id];
                    const chosen = selectedAnswers[q.id];
                    const correct = chosen === q.correctAnswerIndex;
                    const isCurr = idx === currentQuestionIndex;

                    return (
                      <div
                        key={q.id}
                        title={`Question ${idx + 1}`}
                        className={`h-2.5 w-2.5 rounded-full shrink-0 transition-all ${
                          isCurr 
                            ? 'bg-sky-500 ring-2 ring-sky-200 transform scale-110' 
                            : isPassed 
                            ? correct 
                              ? 'bg-emerald-500' 
                              : 'bg-rose-500' 
                            : 'bg-slate-200'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handlePrevQuestion}
                    disabled={currentQuestionIndex === 0}
                    className="p-1 px-3 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-bold text-slate-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                  >
                    Previous
                  </button>

                  {!isQuestionGraded ? (
                    <button
                      onClick={() => handleConfirmAnswer(currentQ.id)}
                      disabled={chosenOptIndex === undefined}
                      className="px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold shadow-sm hover:bg-slate-900 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Confirm / Grade
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-4 py-2 bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:from-sky-600 hover:to-indigo-700 rounded-lg text-xs font-black shadow-md transition-colors cursor-pointer"
                    >
                      {currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Quiz Results / Diploma card */
          <div id="quiz-completion-card" className="bg-white rounded-3xl border border-indigo-100 p-8 shadow-md text-center max-w-2xl mx-auto mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sky-500 via-indigo-500 to-rose-550" />
            
            <span className="text-6xl filter drop-shadow-md inline-block mb-4 animate-bounce">
              {awardBadge}
            </span>

            <h3 className="text-sm font-extrabold text-sky-600 uppercase tracking-widest">
              Digital Certificate of Completion
            </h3>
            <h4 className="text-3xl font-black text-slate-900 font-display mt-1 leading-tight">
              {awardTitle}
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
              {awardDesc}
            </p>

            {/* Diploma plate style and student name */}
            <div className="my-8 p-6 border-2 border-indigo-50 bg-indigo-50/20 rounded-2xl relative max-w-md mx-auto">
              <div className="absolute top-2 left-2 text-[8px] font-mono font-bold text-indigo-400">CLASSROOM ID: B1+SCHOOL</div>
              
              <div className="text-xs italic text-slate-400">Awarded to</div>
              <div className="text-2xl font-black text-indigo-900 underline decoration-indigo-400/50 underline-offset-4 decoration-2 my-2 min-h-[2rem]">
                {studentName ? studentName : 'Inclusion Academic'}
              </div>
              <div className="text-xs text-slate-500 font-medium">
                For demonstrating B1+ hearing competencies on Starting New School monologues.
              </div>

              {/* Stats values */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-indigo-100 pt-4">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Attempted</span>
                  <span className="text-base font-bold text-slate-800 font-display">12 / 12</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Correct</span>
                  <span className="text-base font-bold text-emerald-600 font-display">{stats.correct}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Score</span>
                  <span className="text-base font-bold text-sky-600 font-display">{stats.percentage}%</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={handleResetQuiz}
                className="py-2.5 px-4 bg-slate-105 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition"
              >
                Retake Quiz
              </button>
              <button
                onClick={handleNextPage}
                className="py-2.5 px-6 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-extrabold hover:from-sky-600 hover:to-indigo-700 rounded-xl shadow-md transition cursor-pointer"
              >
                <span>Activity 5: Create a Welcome Plan Poster</span>
              </button>
            </div>
          </div>
        )}

        {/* page footer actions navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm">
          <button
            onClick={handlePrevPage}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-xl transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Stage 3 (Vocabulary)</span>
          </button>

          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden md:inline">
            Stage 4 of 6 Completed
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
              <span>Stage 5: Poster Maker</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
