import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { Compass, ShieldAlert, ArrowRight, Save, Smile, Heart, Users, Star } from 'lucide-react';

interface RatingSituation {
  id: string;
  question: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const SITUATIONS: RatingSituation[] = [
  {
    id: 'sports',
    question: 'How would you feel if you joined a sports team for the first time?',
    icon: Star,
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'party',
    question: 'How would you feel if you went to a party and didn’t know anyone there?',
    icon: Users,
    color: 'from-pink-400 to-rose-500',
  },
  {
    id: 'buddy',
    question: 'How would you feel if you had to sit next to a student who has just joined your class?',
    icon: Heart,
    color: 'from-emerald-400 to-teal-500',
  },
  {
    id: 'school',
    question: 'How would you feel if you started a new school?',
    icon: Compass,
    color: 'from-sky-400 to-indigo-500',
  },
];

const RATING_LABELS = [
  { value: 1, label: 'Very Nervous', emoji: '😰', description: 'Your heart is racing, you feel highly anxious' },
  { value: 2, label: 'A Little Nervous', emoji: '😕', description: 'Uneasy, quiet, wanting to observationally slip in' },
  { value: 3, label: 'Neutral', emoji: '😐', description: 'Not too happy, not too scared, accepting whatever happens' },
  { value: 4, label: 'Quite Confident', emoji: '🙂', description: 'Ready to say hello and try your best' },
  { value: 5, label: 'Very Confident', emoji: '😎', description: 'Eager to make friend connections immediately!' },
];

export default function LeadInPage() {
  const [ratings, setRatings] = useState<Record<string, number>>({
    sports: 3,
    party: 3,
    buddy: 3,
    school: 3,
  });
  const [prediction, setPrediction] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Load previously saved responses
    const savedRatings = localStorage.getItem('leadin_ratings');
    const savedPred = localStorage.getItem('leadin_prediction');
    if (savedRatings) {
      setRatings(JSON.parse(savedRatings));
    }
    if (savedPred) {
      setPrediction(savedPred);
    }
  }, []);

  const handleRatingChange = (id: string, val: number) => {
    setRatings((prev) => ({ ...prev, [id]: val }));
  };

  // Profile generator helper
  const averageConfidence = (Object.values(ratings) as number[]).reduce((a, b) => a + b, 0) / 4;
  let profileName = 'The Balanced Observer';
  let profileDesc = 'You take situations as they come. You have a mix of natural caution and social readiness!';
  if (averageConfidence >= 4) {
    profileName = 'The Social Trailblazer';
    profileDesc = 'You are highly proactive and confident! You adapt in new situations with ease and inspire others.';
  } else if (averageConfidence <= 2) {
    profileName = 'The Reflective Thinker';
    profileDesc = 'You feel high empathy and take time to look before leaping. Starting new school environments feels intense.';
  } else if (ratings.buddy >= 4 && ratings.party <= 2) {
    profileName = 'The Compassionate Co-pilot';
    profileDesc = 'You excel in individual support. You might feel shy at busy parties, but you are a wonderful, warm friend!';
  }

  const handleSave = () => {
    localStorage.setItem('leadin_ratings', JSON.stringify(ratings));
    localStorage.setItem('leadin_prediction', prediction);
    localStorage.setItem('progress_leadin', 'true');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleNextPage = () => {
    handleSave();
    window.location.href = '/listening-1';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Page title area */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold mb-4 border border-sky-100">
            <Compass className="h-4.5 w-4.5" />
            <span>STAGE 1 — Lead-in & Reflection</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display sm:text-4xl">
            Starting new things makes us feel...
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Let\'s kick off the lesson by exploring how you adapt to fresh social settings. We all have different baselines!
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-sky-50 border-l-4 border-sky-500 p-4 rounded-r-xl mb-8 shadow-sm">
          <h3 className="font-bold text-sky-900 text-sm flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-sky-600" />
            Student Instructions:
          </h3>
          <p className="text-sky-800 text-xs mt-1 leading-relaxed">
            Rate how you would feel in each of the 4 card situations below. Move the slider from <strong>1 (Very Nervous 😰)</strong> to <strong>5 (Very Confident 😎)</strong>. Once rated, write down how you think teenagers feel when starting a new school.
          </p>
        </div>

        {/* 4 situations cards list */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {SITUATIONS.map((situation) => {
            const currentVal = ratings[situation.id];
            const activeRating = RATING_LABELS.find((r) => r.value === currentVal) || RATING_LABELS[2];
            const IconComponent = situation.icon;

            return (
              <div 
                key={situation.id} 
                id={`card-${situation.id}`}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                {/* Visual side-strip */}
                <div className="absolute top-0 left-0 w-2 h-full bg-slate-200 group-hover:bg-sky-400 transition-colors" />

                <div>
                  <div className="flex items-center gap-3 mb-4 pl-2">
                    <span className={`p-2 rounded-xl bg-gradient-to-tr ${situation.color} text-white shadow-sm`}>
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm pr-2 sm:text-base leading-tight">
                      {situation.question}
                    </h3>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-between gap-4 mb-4">
                    <span className="text-3xl filter drop-shadow-sm select-none">
                      {activeRating.emoji}
                    </span>
                    <div className="text-right flex-1">
                      <span className="inline-block font-bold text-xs px-2.5 py-1 bg-sky-100 text-sky-800 rounded-full border border-sky-50">
                        {currentVal} — {activeRating.label}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-1 italic">
                        {activeRating.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rating scale slider */}
                <div className="mt-2 pl-2">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={currentVal}
                    onChange={(e) => handleRatingChange(situation.id, parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1 px-1">
                    <span>1 (😰)</span>
                    <span>2 (😕)</span>
                    <span>3 (😐)</span>
                    <span>4 (🙂)</span>
                    <span>5 (😎)</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Student Adaptive profile badge */}
        <div id="student-personality-profile" className="bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-2xl p-6 shadow-md mb-8 flex flex-col md:flex-row items-center gap-6">
          <div className="h-16 w-16 shrink-0 bg-white/10 rounded-full border border-white/20 flex items-center justify-center text-4xl shadow-sm">
            🛡️
          </div>
          <div className="text-center md:text-left flex-1">
            <span className="text-[10px] uppercase font-extrabold tracking-widest bg-white/20 px-2.5 py-1 rounded-full">
              Your Dynamic Adaptability Badge
            </span>
            <h4 className="text-xl font-black mt-1 font-display">
              {profileName}
            </h4>
            <p className="text-xs text-sky-100 mt-1 font-medium leading-relaxed">
              {profileDesc}
            </p>
          </div>
        </div>

        {/* FollowUp Question input */}
        <div id="followup-form" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600 mt-0.5">
              <Smile className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm pr-2 sm:text-base leading-tight">
                Follow-up Question (Prediction):
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                How do you think the teenagers feel when they start a new school? Write your thoughts in English.
              </p>
            </div>
          </div>

          <textarea
            value={prediction}
            onChange={(e) => setPrediction(e.target.value)}
            placeholder="e.g., I think they feel very nervous and lonely because they don't know anyone yet, and everything is unfamiliar..."
            rows={3}
            className="w-full bg-slate-50 border border-slate-200 active:border-sky-500 focus:border-sky-500 rounded-xl p-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-colors"
          />
        </div>

        {/* Footer actions page controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            Step 1 of 6 Completed?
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
              disabled={!prediction.trim()}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:from-sky-600 hover:to-indigo-700 font-extrabold text-xs rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Activity 2: Teenager Monologues</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
