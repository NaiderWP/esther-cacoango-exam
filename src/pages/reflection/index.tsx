import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { Award, ArrowLeft, Save, Sparkles, Heart, RefreshCw, Send, CheckCircle } from 'lucide-react';
import { SPEAKERS } from '../../data';

export default function ReflectionPage() {
  // 3-2-1 Reflection State
  const [emotion1, setEmotion1] = useState('');
  const [emotion2, setEmotion2] = useState('');
  const [emotion3, setEmotion3] = useState('');
  
  const [action1, setAction1] = useState('');
  const [action2, setAction2] = useState('');
  
  const [learnedThing, setLearnedThing] = useState('');

  // Selected Extension Activity
  const [selectedExtension, setSelectedExtension] = useState<'social' | 'thanks'>('social');
  
  // Extension A (Social Media)
  const [socialPerspectiveSpeaker, setSocialPerspectiveSpeaker] = useState('femi');
  const [socialPostText, setSocialPostText] = useState('');
  const [socialResponseText, setSocialResponseText] = useState('');
  
  // Extension B (Thank-you message)
  const [thanksMessageText, setThanksMessageText] = useState('');

  const [isSaved, setIsSaved] = useState(false);
  const [passportGenerated, setPassportGenerated] = useState(false);

  useEffect(() => {
    // Load state
    const saved321 = localStorage.getItem('reflection_321');
    const savedExtType = localStorage.getItem('reflection_ext_type');
    const savedSocialPersp = localStorage.getItem('reflection_social_persp');
    const savedSocialPost = localStorage.getItem('reflection_social_post');
    const savedSocialResp = localStorage.getItem('reflection_social_resp');
    const savedThanksVal = localStorage.getItem('reflection_thanks_val');
    const generated = localStorage.getItem('reflection_passport_generated') === 'true';

    if (saved321) {
      const parsed = JSON.parse(saved321);
      setEmotion1(parsed.emotion1 || '');
      setEmotion2(parsed.emotion2 || '');
      setEmotion3(parsed.emotion3 || '');
      setAction1(parsed.action1 || '');
      setAction2(parsed.action2 || '');
      setLearnedThing(parsed.learnedThing || '');
    }

    if (savedExtType) setSelectedExtension(savedExtType as any);
    if (savedSocialPersp) setSocialPerspectiveSpeaker(savedSocialPersp);
    if (savedSocialPost) setSocialPostText(savedSocialPost);
    if (savedSocialResp) setSocialResponseText(savedSocialResp);
    if (savedThanksVal) setThanksMessageText(savedThanksVal);
    setPassportGenerated(generated);
  }, []);

  const handleGeneratePassport = (e: React.FormEvent) => {
    e.preventDefault();
    setPassportGenerated(true);
    localStorage.setItem('reflection_passport_generated', 'true');
    handleSave();
  };

  const handleSave = () => {
    const data321 = { emotion1, emotion2, emotion3, action1, action2, learnedThing };
    localStorage.setItem('reflection_321', JSON.stringify(data321));
    localStorage.setItem('reflection_ext_type', selectedExtension);
    localStorage.setItem('reflection_social_persp', socialPerspectiveSpeaker);
    localStorage.setItem('reflection_social_post', socialPostText);
    localStorage.setItem('reflection_social_resp', socialResponseText);
    localStorage.setItem('reflection_thanks_val', thanksMessageText);
    localStorage.setItem('progress_reflection', 'true');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handlePrevPage = () => {
    window.location.href = '/welcome-plan';
  };

  const handleResetReflection = () => {
    setEmotion1('');
    setEmotion2('');
    setEmotion3('');
    setAction1('');
    setAction2('');
    setLearnedThing('');
    setSocialPostText('');
    setSocialResponseText('');
    setThanksMessageText('');
    setPassportGenerated(false);
    
    localStorage.removeItem('reflection_321');
    localStorage.removeItem('reflection_social_post');
    localStorage.removeItem('reflection_social_resp');
    localStorage.removeItem('reflection_thanks_val');
    localStorage.removeItem('reflection_passport_generated');
    localStorage.removeItem('progress_reflection');
  };

  const speakerSelectionObj = SPEAKERS.find(s => s.id === socialPerspectiveSpeaker) || SPEAKERS[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Stage header info */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold mb-4 border border-sky-100">
            <Award className="h-4.5 w-4.5" />
            <span>STAGE 6 — Reflection & Extension Tasks</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display sm:text-4xl">
            My Learning Journal & Passport
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Consolidate what you learned about starting new schools. Complete your 3-2-1 reflection grid and optional communicative extension writing projects.
          </p>
        </div>

        {/* 3-2-1 Reflection Segment */}
        <div className="grid gap-6 lg:grid-cols-5 mb-8">
          {/* Input field cards */}
          <form onSubmit={handleGeneratePassport} className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-105 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2.5 flex items-center justify-between">
              <span>📝 Digital 3-2-1 Reflection Form</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 px-2.5 py-1 rounded">STAGE 6A</span>
            </h3>

            {/* Part 3: Three Emotions */}
            <div>
              <label className="block text-xs font-black text-indigo-705 uppercase tracking-wider mb-2">
                🌟 3 emotions you felt when you listened to the teenagers:
              </label>
              <div className="grid gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  value={emotion1}
                  onChange={(e) => setEmotion1(e.target.value)}
                  placeholder="Emotion 1 (e.g. Sad)"
                  className="bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-2.5 py-2 text-xs font-medium focus:outline-none transition-colors"
                  required
                />
                <input
                  type="text"
                  value={emotion2}
                  onChange={(e) => setEmotion2(e.target.value)}
                  placeholder="Emotion 2 (e.g. Surprised)"
                  className="bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-2.5 py-2 text-xs font-medium focus:outline-none transition-colors"
                  required
                />
                <input
                  type="text"
                  value={emotion3}
                  onChange={(e) => setEmotion3(e.target.value)}
                  placeholder="Emotion 3 (e.g. Hopeful)"
                  className="bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-2.5 py-2 text-xs font-medium focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Part 2: Two Actions */}
            <div>
              <label className="block text-xs font-black text-emerald-705 uppercase tracking-wider mb-2">
                🤝 2 tangible actions you would take if a new student joined your class:
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  value={action1}
                  onChange={(e) => setAction1(e.target.value)}
                  placeholder="Action 1 (e.g. I will invite them to sit with me during lunch)"
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-505 rounded-xl px-2.5 py-2 text-xs font-medium focus:outline-none transition-colors"
                  required
                />
                <input
                  type="text"
                  value={action2}
                  onChange={(e) => setAction2(e.target.value)}
                  placeholder="Action 2 (e.g. I will show them where the school locker block is)"
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-505 rounded-xl px-2.5 py-2 text-xs font-medium focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Part 1: One thing learned */}
            <div>
              <label className="block text-xs font-black text-sky-705 uppercase tracking-wider mb-2">
                💡 1 thing you learnt from these monologues:
              </label>
              <textarea
                value={learnedThing}
                onChange={(e) => setLearnedThing(e.target.value)}
                placeholder="Write the most important lesson you learned about inclusion or active listening..."
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-505 rounded-xl p-3 text-xs focus:outline-none font-medium leading-relaxed transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-800 text-white rounded-xl text-xs font-extrabold hover:bg-slate-900 transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Sparkles className="h-4.5 w-4.5" />
              <span>Generate My Learning Passport</span>
            </button>
          </form>

          {/* Right: Gorgeous Static Learning Passport Display Card */}
          <div className="lg:col-span-2">
            {!passportGenerated ? (
              <div className="h-full py-16 bg-gradient-to-tr from-slate-100 to-indigo-50/10 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-6 text-slate-400 text-xs">
                <span>🎫</span>
                <span className="font-bold text-slate-500 mt-2">Personal Passport Preview</span>
                <span className="max-w-xs mt-1 leading-relaxed">Fill in the 3-2-1 reflection fields on the left and click "Generate" to lock in your custom digital learning certificate!</span>
              </div>
            ) : (
              <div 
                id="learning-passport-card" 
                className="bg-indigo-950 text-white p-6 rounded-3xl shadow-xl flex flex-col justify-between h-full relative border-[6px] border-indigo-900 overflow-hidden"
              >
                {/* Mock school stamp watermark */}
                <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full border-4 border-indigo-400/10 flex items-center justify-center text-indigo-400/5 rotate-12 font-black select-none pointer-events-none text-center">
                  INCLUDED SCHOOLS PROJ 
                </div>

                <div>
                  <div className="flex justify-between items-start border-b border-white/10 pb-3 mb-4">
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-400">PASSPORT OF BELONGING</span>
                      <h4 className="text-xl font-black font-display text-white mt-0.5">My Learning Record</h4>
                    </div>
                    <span className="text-2xl animate-bounce">🎓</span>
                  </div>

                  <div className="space-y-4">
                    {/* Emotion checklist */}
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-300">Emotions Experienced:</span>
                      <div className="flex gap-1.5 flex-wrap mt-1">
                        {[emotion1, emotion2, emotion3].map((emo, idx) => (
                          <span key={idx} className="text-[10px] font-bold bg-white/10 text-white border border-white/10 px-2 py-0.5 rounded-full capitalize">
                            {emo}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions list */}
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-300">Action Plan for Newcomers:</span>
                      <ul className="mt-1 space-y-1 text-xs">
                        <li className="flex items-start gap-1 text-sky-250 italic">
                          <span>•</span>
                          <span>"{action1}"</span>
                        </li>
                        <li className="flex items-start gap-1 text-sky-250 italic">
                          <span>•</span>
                          <span>"{action2}"</span>
                        </li>
                      </ul>
                    </div>

                    {/* Crucial take away */}
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-300 font-sans">Thing Learned:</span>
                      <p className="text-xs text-indigo-150 leading-relaxed font-sans italic mt-1 bg-white/5 p-2 rounded-xl border border-white/5 font-medium">
                        "{learnedThing}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center text-[10px] text-white/50 font-mono">
                  <div className="flex items-center gap-2">
                    <span>STAMP: APPROVED B1+</span>
                    {/* Teen connection portraits as Passport stamps */}
                    <div className="flex -space-x-1.5 bg-indigo-950/40 p-0.5 rounded-lg border border-white/10 shrink-0">
                      {['zainab', 'femi', 'hanna', 'adam'].map((id) => (
                        <div key={id} className="h-4.5 w-4.5 rounded bg-indigo-900 border border-white/20 overflow-hidden relative select-none">
                          <img 
                            src={`/${id}.png`} 
                            className="absolute inset-0 h-full w-full object-cover" 
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            alt={id}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="text-emerald-450 font-extrabold flex items-center gap-1">
                    <CheckCircle className="h-3 w-3 text-emerald-400" />
                    <span>VERIFIED JOURNEY</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Extension Communicative Write Panel */}
        <div id="extension-writing-board" className="bg-white rounded-2xl border border-slate-105 p-6 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-150 pb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                <span>🌍</span>
                Extension Communicative Tasks (Optional)
              </h3>
              <p className="text-xs text-slate-500 mt-1">Toggle between Task A and Task B to hone your English essay writing skills.</p>
            </div>

            {/* Extension toggler */}
            <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto border border-slate-200">
              <button
                onClick={() => setSelectedExtension('social')}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold transition ${
                  selectedExtension === 'social' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800 cursor-pointer'
                }`}
              >
                Task A: Ask advice query
              </button>
              <button
                onClick={() => setSelectedExtension('thanks')}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold transition ${
                  selectedExtension === 'thanks' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800 cursor-pointer'
                }`}
              >
                Task B: Thank-You Note
              </button>
            </div>
          </div>

          {selectedExtension === 'social' ? (
            /* Extension A: Social media draft query */
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Choose one speaker character (Zainab, Femi, Hanna, or Adam) and draft a social media post in their perspective asking for advice on starting new situations.
                </p>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1.5">1. Select Teenager Speaker:</label>
                  <select
                    value={socialPerspectiveSpeaker}
                    onChange={(e) => setSocialPerspectiveSpeaker(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-lg p-2 text-xs font-semibold text-slate-700"
                  >
                    <option value="zainab">Zainab (language struggles, loves math)</option>
                    <option value="femi">Femi (lonely, classmates have tight groups)</option>
                    <option value="hanna">Hanna (buddy helped but inside jokes remain hard)</option>
                    <option value="adam">Adam (stared at for style, retreats to phone)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1.5">2. Write Perspective Post:</label>
                  <textarea
                    value={socialPostText}
                    onChange={(e) => setSocialPostText(e.target.value)}
                    placeholder={`e.g., Hi everyone, it's ${speakerSelectionObj.name}. I started my new school this week. It is difficult because...`}
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-505 rounded-xl p-3 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1.5">3. Simulated Response from a Buddy (or write yourself!):</label>
                  <textarea
                    value={socialResponseText}
                    onChange={(e) => setSocialResponseText(e.target.value)}
                    placeholder="e.g., Hey! Don't worry, everyone feels a little out of place at first. Why don't we sit together during maths tomorrow?..."
                    rows={3}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-505 rounded-xl p-3 text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Live mockup layout preview */}
              <div className="flex flex-col justify-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-2 font-mono block text-center sm:text-left">
                  Social Post Mockup Preview
                </span>

                <div className="bg-slate-50 p-4 rounded-3xl border border-slate-200 text-xs shadow-inner">
                  {/* Subject PostCard */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-105 shadow-sm space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                      <div className={`h-8 w-8 rounded-full ${speakerSelectionObj.avatarColor} text-white font-extrabold flex items-center justify-center text-xs border border-white/20 select-none overflow-hidden relative`}>
                        <img 
                          src={`/${speakerSelectionObj.id}.png`} 
                          className="absolute inset-0 h-full w-full object-cover" 
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          alt={speakerSelectionObj.name}
                        />
                        <span className="relative z-10">{speakerSelectionObj.name[0]}</span>
                      </div>
                      <div>
                        <strong className="text-slate-805 block">{speakerSelectionObj.name}</strong>
                        <span className="text-[10px] text-slate-400 font-bold tracking-wider leading-none">@{speakerSelectionObj.id}_esl</span>
                      </div>
                    </div>
                    
                    <p className="italic text-slate-705 font-sans leading-relaxed break-words">
                      {socialPostText ? `"${socialPostText}"` : '"Draft your character help request on the left side..."'}
                    </p>
                  </div>

                  {/* Reply card */}
                  {socialResponseText && (
                    <div className="bg-emerald-50 border border-emerald-100/60 rounded-2xl p-4 mt-3 shadow-sm space-y-3 relative ml-4">
                      {/* Arrow connecting */}
                      <div className="absolute top-2 -left-2.5 h-3 w-3 bg-emerald-50 border-b border-l border-emerald-100/60 rotate-45 transform select-none" />

                      <div className="flex items-center gap-2 pb-2 border-b border-emerald-200/45">
                        <div className="h-8 w-8 rounded-full bg-indigo-600 text-white font-black flex items-center justify-center text-xs border border-white/20 select-none">
                          G
                        </div>
                        <div>
                          <strong className="text-emerald-950 block">Georgia (Buddy)</strong>
                          <span className="text-[9px] text-emerald-600 font-bold tracking-wider leading-none">@georgia_helper</span>
                        </div>
                      </div>

                      <p className="italic text-emerald-950 font-sans leading-relaxed break-words">
                        "{socialResponseText}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Extension B: Hanna Thank You note block */
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Imagine you are <strong>Hanna</strong>. Write an elegant, heartfelt thank-you message to your buddy <strong>Georgia</strong> for helping you locate buildings and introducing friends on your first day of school.
                </p>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1.5">Draft Your Thank-You Message:</label>
                  <textarea
                    value={thanksMessageText}
                    onChange={(e) => setThanksMessageText(e.target.value)}
                    placeholder="Dear Georgia, I wanted to write this note to thank you so much for being my school buddy... It made starting school so much easier for me..."
                    rows={7}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-505 rounded-xl p-3 text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Hand written message note preview */}
              <div className="flex flex-col justify-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-2 font-mono block text-center sm:text-left">
                  Hanna's handwritten letter preview
                </span>

                <div 
                  id="handwritten-letter-notebook" 
                  className="bg-amber-50/50 border border-amber-200 p-8 rounded-2xl relative shadow-md notebook-ruled min-h-64"
                  style={{ backgroundImage: 'radial-gradient(#ddd 1px, transparent 1px)', backgroundSize: '16px 16px' }}
                >
                  <div className="absolute top-2 left-2 text-[10px] font-mono text-amber-550 opacity-60 uppercase font-black">Hanna's Desk</div>
                  
                  {/* Ruled lines */}
                  <div className="space-y-3 font-serif italic text-sm text-slate-800 pt-4 leading-relaxed pr-2 font-display break-words">
                    {thanksMessageText ? (
                      <p className="whitespace-pre-line">"{thanksMessageText}"</p>
                    ) : (
                      <p className="text-slate-400 text-center italic py-12">
                        Draft your postcard on the left side to watch Hanna's handwritten letter compiled...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Lesson termination celebratory block */}
        <div className="bg-gradient-to-tr from-sky-50 to-indigo-50 border border-sky-100 rounded-3xl p-8 shadow-sm text-center">
          <span className="text-4xl animate-bounce inline-block mb-3">🎓</span>
          <h3 className="text-xl font-black text-indigo-905 font-display">Congratulations, Lesson Completed!</h3>
          <p className="text-xs text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
            You completed all key stages of the <strong>Starting a New School</strong> lesson plan including interactive rating meters, listening matches, comprehensive vocab blank fills, multiple choice MCQ graded exams, and cooperative inclusion posters!
          </p>

          <button
            onClick={handleResetReflection}
            className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-xl transition"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Entire Lesson Data & Restart</span>
          </button>
        </div>

        {/* page footer actions navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm mt-8">
          <button
            onClick={handlePrevPage}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-xl transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Stage 5 (Poster)</span>
          </button>

          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden md:inline">
            Stage 6 of 6 Completed
          </span>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleSave}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs rounded-xl transition-all"
            >
              <Save className="h-4 w-4" />
              <span>{isSaved ? 'Saved!' : 'Save Progress'}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
