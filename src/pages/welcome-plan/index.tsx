import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { Sparkles, ArrowLeft, ArrowRight, Save, Plus, Star, Palette, RefreshCw, LayoutGrid, Trash2 } from 'lucide-react';
import { WELCOME_IDEAS } from '../../data';
import { WelcomePlanIdea, WelcomePoster } from '../../types';

export default function WelcomePlanPage() {
  const [brainstormedIdeas, setBrainstormedIdeas] = useState<WelcomePlanIdea[]>([]);
  const [customTitle, setCustomTitle] = useState('Everyone is Welcome!');
  const [selectedTheme, setSelectedTheme] = useState<'slate' | 'emerald' | 'amber' | 'rose' | 'indigo'>('indigo');
  const [creatorName, setCreatorName] = useState('');
  
  // Custom temporary inputs for making a new idea
  const [tempIdeaTitle, setTempIdeaTitle] = useState('');
  const [tempIdeaDesc, setTempIdeaDesc] = useState('');
  const [tempIdeaCat, setTempIdeaCat] = useState<'buddy' | 'events' | 'cultural' | 'sports' | 'custom'>('custom');

  const [isSaved, setIsSaved] = useState(false);
  const [activeStep, setActiveStep] = useState<1 | 2>(1); // 1: Brainstorm 5 ideas, 2: Layout Poster (Choose 3)

  useEffect(() => {
    // Load previously drafted plans
    const savedIdeas = localStorage.getItem('welcome_ideas');
    const savedTitle = localStorage.getItem('welcome_title');
    const savedTheme = localStorage.getItem('welcome_theme');
    const savedCreator = localStorage.getItem('welcome_creator');

    // Default load some pre-made templates if nothing saved
    if (savedIdeas) {
      setBrainstormedIdeas(JSON.parse(savedIdeas));
    } else {
      // Pre-populate with first 3 classic ones from lesson plan slides
      setBrainstormedIdeas(WELCOME_IDEAS.slice(0, 3));
    }

    if (savedTitle) setCustomTitle(savedTitle);
    if (savedTheme) setSelectedTheme(savedTheme as any);
    
    const loadedCreatorName = savedCreator || localStorage.getItem('student_name') || '';
    setCreatorName(loadedCreatorName);
  }, []);

  const handleAddPremadeIdea = (idea: WelcomePlanIdea) => {
    if (brainstormedIdeas.some((i) => i.id === idea.id)) return; // Prevent duplicates
    setBrainstormedIdeas((prev) => [...prev, idea]);
  };

  const handleCreateCustomIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempIdeaTitle.trim() || !tempIdeaDesc.trim()) return;

    const newIdea: WelcomePlanIdea = {
      id: 'custom_idea_' + Date.now(),
      title: tempIdeaTitle.trim(),
      description: tempIdeaDesc.trim(),
      category: tempIdeaCat,
    };

    setBrainstormedIdeas((prev) => [...prev, newIdea]);
    setTempIdeaTitle('');
    setTempIdeaDesc('');
    setTempIdeaCat('custom');
  };

  const handleDeleteIdea = (id: string) => {
    setBrainstormedIdeas((prev) => prev.filter((i) => i.id !== id));
  };

  // Toggle selection on poster ideas list (we want exactly 3 selected max)
  const [selectedIdeaIdsForPoster, setSelectedIdeaIdsForPoster] = useState<string[]>([]);

  useEffect(() => {
    // Sync poster select state - pick first 3 brainstormed as defaults
    if (brainstormedIdeas.length > 0 && selectedIdeaIdsForPoster.length === 0) {
      setSelectedIdeaIdsForPoster(brainstormedIdeas.slice(0, 3).map((i) => i.id));
    }
  }, [brainstormedIdeas]);

  const handleTogglePosterIdea = (id: string) => {
    if (selectedIdeaIdsForPoster.includes(id)) {
      setSelectedIdeaIdsForPoster((prev) => prev.filter((item) => item !== id));
    } else {
      if (selectedIdeaIdsForPoster.length >= 3) {
        // Remove first and add new (keep max 3)
        setSelectedIdeaIdsForPoster((prev) => [...prev.slice(1), id]);
      } else {
        setSelectedIdeaIdsForPoster((prev) => [...prev, id]);
      }
    }
  };

  const handleSave = () => {
    localStorage.setItem('welcome_ideas', JSON.stringify(brainstormedIdeas));
    localStorage.setItem('welcome_title', customTitle);
    localStorage.setItem('welcome_theme', selectedTheme);
    localStorage.setItem('welcome_creator', creatorName);
    localStorage.setItem('progress_welcomeplan', 'true');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleNextPage = () => {
    handleSave();
    window.location.href = '/reflection';
  };

  const handlePrevPage = () => {
    window.location.href = '/listening-2';
  };

  // Theme palettes maps
  const THEME_STYLES = {
    slate: {
      bg: 'bg-slate-900',
      border: 'border-slate-800',
      text: 'text-white',
      accent: 'bg-slate-800 text-slate-100',
      card: 'bg-slate-850/65 border-slate-750 text-slate-205',
      accentColor: 'text-slate-400',
      gradient: 'from-slate-800 via-slate-900 to-slate-950',
    },
    emerald: {
      bg: 'bg-emerald-900',
      border: 'border-emerald-800',
      text: 'text-white',
      accent: 'bg-emerald-850 text-emerald-100',
      card: 'bg-emerald-950/70 border-emerald-800 text-emerald-200',
      accentColor: 'text-teal-300',
      gradient: 'from-emerald-850 via-teal-900 to-emerald-950',
    },
    amber: {
      bg: 'bg-amber-955 bg-gradient-to-tr from-amber-950 to-orange-950',
      border: 'border-amber-900',
      text: 'text-white',
      accent: 'bg-amber-900 text-amber-100',
      card: 'bg-amber-955/60 border-amber-900 text-amber-200',
      accentColor: 'text-amber-300',
      gradient: 'from-amber-900 via-amber-950 to-orange-950',
    },
    rose: {
      bg: 'bg-rose-950',
      border: 'border-rose-900',
      text: 'text-white',
      accent: 'bg-rose-900 text-rose-100',
      card: 'bg-rose-955/65 border-rose-900 text-rose-105',
      accentColor: 'text-rose-300',
      gradient: 'from-rose-900 via-rose-950 to-red-955',
    },
    indigo: {
      bg: 'bg-indigo-950',
      border: 'border-indigo-900',
      text: 'text-white',
      accent: 'bg-indigo-900 text-indigo-100',
      card: 'bg-indigo-955/60 border-indigo-900 text-indigo-105',
      accentColor: 'text-indigo-300',
      gradient: 'from-indigo-905 via-indigo-950 to-violet-955',
    },
  };

  const THEME_BUTTONS = [
    { key: 'slate', name: 'Slate Gray', class: 'bg-slate-700' },
    { key: 'emerald', name: 'Emerald', class: 'bg-emerald-600' },
    { key: 'amber', name: 'Autumn Amber', class: 'bg-amber-600' },
    { key: 'rose', name: 'Rose Red', class: 'bg-rose-600' },
    { key: 'indigo', name: 'Cosmic Indigo', class: 'bg-indigo-600' },
  ];

  const currentTheme = THEME_STYLES[selectedTheme] || THEME_STYLES.indigo;
  const activePosterIdeas = brainstormedIdeas.filter((i) => selectedIdeaIdsForPoster.includes(i.id));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Title stage description */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold mb-4 border border-sky-100">
              <Sparkles className="h-4.5 w-4.5" />
              <span>STAGE 5 — Productive Task (Digital Poster Builder)</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display sm:text-4xl">
              Create a Welcome Plan Poster!
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Collaborate and compile a list of inclusion ideas. Choose the best 3 to place on an elegant, corridor-ready digital poster.
            </p>
          </div>

          {/* Stepper buttons */}
          <div className="flex gap-2 bg-slate-100 p-1 rounded-xl self-start md:self-auto shadow-inner">
            <button
              onClick={() => setActiveStep(1)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeStep === 1 ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              1. Brainstorm Ideas ({brainstormedIdeas.length})
            </button>
            <button
              onClick={() => setActiveStep(2)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeStep === 2 ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              2. Design Poster Layout
            </button>
          </div>
        </div>

        {/* STEP 1: Brainstorm boards */}
        {activeStep === 1 ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left: Creator Panel - Custom Ideas Input */}
            <div className="lg:col-span-1 space-y-6">
              {/* Creator identifier */}
              <div className="bg-white p-5 rounded-2xl border border-slate-105 shadow-sm">
                <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2">Poster Creators / Group Name:</label>
                <input
                  type="text"
                  value={creatorName}
                  onChange={(e) => {
                    setCreatorName(e.target.value);
                    localStorage.setItem('welcome_creator', e.target.value);
                  }}
                  placeholder="e.g., Group 4 (Sophia, Marc, Liam)..."
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-sky-500 rounded-xl p-3 text-xs font-bold text-slate-850 focus:outline-none transition-colors"
                />
              </div>

              {/* Creator Form */}
              <form onSubmit={handleCreateCustomIdea} className="bg-white p-5 rounded-2xl border border-slate-105 shadow-sm flex flex-col gap-4">
                <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-2 text-sm flex items-center justify-between">
                  <span>💡 Write a Custom Idea</span>
                  <span className="text-[10px] text-sky-600 uppercase font-black tracking-wide">CEFR B1+</span>
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Idea Title:</label>
                  <input
                    type="text"
                    value={tempIdeaTitle}
                    onChange={(e) => setTempIdeaTitle(e.target.value)}
                    placeholder="e.g., Friday Afternoon Boardgames"
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-sky-505 rounded-xl p-2.5 text-xs focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Inclusion Objective (How it helps):</label>
                  <textarea
                    value={tempIdeaDesc}
                    onChange={(e) => setTempIdeaDesc(e.target.value)}
                    placeholder="Explain how this project helps students like Zainab with English, or stops Adam from feeling lonely during lunch break..."
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-sky-505 rounded-xl p-3 text-xs placeholder-slate-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Inclusion Theme:</label>
                  <select
                    value={tempIdeaCat}
                    onChange={(e) => setTempIdeaCat(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs focus:outline-none font-semibold text-slate-700"
                  >
                    <option value="buddy">Student Buddy System (Buddy)</option>
                    <option value="events">Events & Activities (Club)</option>
                    <option value="cultural">Diversity & Heritage (Cultural)</option>
                    <option value="sports">Athletics & Play (Sports)</option>
                    <option value="custom">General Belonging (Custom)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900 transition flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Brainstorm Idea</span>
                </button>
              </form>
            </div>

            {/* Right: Brainstorming pool cards & Pre-made templates slider */}
            <div className="lg:col-span-2 space-y-6">
              {/* Pre-made template suggestions drawer */}
              <div className="bg-white p-5 rounded-2xl border border-slate-105 shadow-sm">
                <h3 className="font-bold text-slate-900 text-sm mb-3">Add Lesson-Plan Suggestions:</h3>
                <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth">
                  {WELCOME_IDEAS.map((idea) => {
                    const isAdded = brainstormedIdeas.some((i) => i.id === idea.id);
                    return (
                      <button
                        key={idea.id}
                        onClick={() => handleAddPremadeIdea(idea)}
                        disabled={isAdded}
                        className={`text-left p-3 rounded-xl border shrink-0 w-64 flex flex-col justify-between transition ${
                          isAdded 
                            ? 'bg-emerald-50 border-emerald-200 opacity-60' 
                            : 'bg-slate-50 border-slate-200 hover:border-sky-500 hover:bg-white cursor-pointer'
                        }`}
                      >
                        <div>
                          <strong className="text-xs text-slate-805 block truncate">{idea.title}</strong>
                          <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{idea.description}</p>
                        </div>
                        <span className={`text-[9px] font-black uppercase mt-3 tracking-widest ${
                          isAdded ? 'text-emerald-700' : 'text-sky-600'
                        }`}>
                          {isAdded ? '✓ Added' : '+ Add Idea'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ideas bucket */}
              <div className="bg-white p-6 rounded-2xl border border-slate-105 shadow-sm">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                  <h3 className="font-bold text-slate-900 text-sm">Your Brainstormed Inclusion Pool ({brainstormedIdeas.length} ideas)</h3>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden sm:inline">Add at least 3 ideas, then go to Step 2</span>
                </div>

                {brainstormedIdeas.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-400 border-2 border-dashed border-slate-100 bg-slate-50/50 rounded-2xl flex flex-col items-center justify-center gap-2">
                    <span>💡 Your Brainstorm Pool is empty!</span>
                    <span>Use the pre-made templates suggestion bar above or write a custom idea to begin.</span>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {brainstormedIdeas.map((idea) => (
                      <div
                        key={idea.id}
                        className="bg-slate-50/45 hover:bg-white border hover:border-slate-300 p-4 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <h4 className="font-extrabold text-xs text-slate-900 pr-1 leading-snug">{idea.title}</h4>
                            <span className="text-[9px] uppercase font-bold tracking-widest bg-slate-200/50 text-slate-600 px-1.5 py-0.5 rounded">
                              {idea.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 italic font-sans leading-relaxed">
                            "{idea.description}"
                          </p>
                        </div>

                        <div className="mt-4 border-t border-slate-100 pt-3 flex justify-between items-center leading-none">
                          <button
                            onClick={() => handleTogglePosterIdea(idea.id)}
                            className={`text-[10px] font-extrabold px-2 py-1 rounded transition-colors cursor-pointer ${
                              selectedIdeaIdsForPoster.includes(idea.id)
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-205 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                            }`}
                          >
                            {selectedIdeaIdsForPoster.includes(idea.id) ? '📌 Pinned to Poster' : 'Pin to Poster'}
                          </button>

                          <button
                            onClick={() => handleDeleteIdea(idea.id)}
                            className="p-1 hover:text-rose-600 text-slate-350 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Delete brainstorm idea"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Next visual step pointer */}
                {brainstormedIdeas.length >= 3 && (
                  <div className="mt-6 text-right">
                    <button
                      onClick={() => setActiveStep(2)}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Proceed to Step 2: Poster Layout</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* STEP 2: Poster Layout and Presets configuration */
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left: Design Toolbox Configurator */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-105 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
                  <Palette className="h-5 w-5 text-sky-505" />
                  <span>Design Toolbox</span>
                </h3>

                {/* Poster title config */}
                <div className="mb-5">
                  <label className="block text-xs font-bold text-slate-705 mb-2">Poster Title:</label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Everyone is Welcome!"
                    className="w-full bg-slate-50 border border-slate-250 focus:bg-white focus:border-indigo-500 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none transition-colors"
                  />
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">e.g. "We Stand Together", "Our School, Our Space"</p>
                </div>

                {/* Color preset theme */}
                <div className="mb-5">
                  <label className="block text-xs font-bold text-slate-705 mb-2">Color Palette Theme Selection:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {THEME_BUTTONS.map((t) => (
                      <button
                        key={t.key}
                        onClick={() => setSelectedTheme(t.key as any)}
                        className={`p-2.5 rounded-xl text-left border flex items-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                          selectedTheme === t.key 
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-950 shadow-sm ring-1 ring-indigo-305' 
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className={`h-4 w-4 rounded-full ${t.class} shadow-inner shrink-0`} />
                        <span className="truncate">{t.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Ideas selector list */}
                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-2">
                    Select Ideas to Include (Select Exactly 3):
                  </label>
                  <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar bg-slate-50 p-3 rounded-xl border border-slate-105">
                    {brainstormedIdeas.map((idea) => {
                      const isSelected = selectedIdeaIdsForPoster.includes(idea.id);
                      return (
                        <button
                          key={idea.id}
                          onClick={() => handleTogglePosterIdea(idea.id)}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                            isSelected 
                              ? 'bg-white border-indigo-400 text-indigo-900 shadow-sm font-bold' 
                              : 'bg-slate-50/50 border-transparent text-slate-600 hover:bg-white hover:border-slate-205'
                          }`}
                        >
                          <span className="truncate pr-2">{idea.title}</span>
                          <span className={`h-4 w-4 shrink-0 rounded-full border text-[10px] font-black flex items-center justify-center ${
                            isSelected ? 'bg-indigo-600 text-white border-transparent' : 'border-slate-350 bg-white text-slate-400'
                          }`}>
                            {isSelected ? '✓' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Immersive Digital Poster View Canvas */}
            <div className="lg:col-span-3">
              <div 
                id="digital-poster-container" 
                className={`w-full rounded-3xl p-8 sm:p-10 shadow-xl transition-all duration-350 relative border-8 border-white ${currentTheme.bg} ${currentTheme.gradient}`}
              >
                {/* Mock hanging push-pins decoration */}
                <div className="absolute top-2 left-6 h-5 w-5 rounded-full bg-slate-200 border-2 border-slate-300 shadow opacity-50 flex items-center justify-center font-bold text-[8px] text-slate-500 shrink-0">📍</div>
                <div className="absolute top-2 right-6 h-5 w-5 rounded-full bg-slate-200 border-2 border-slate-300 shadow opacity-50 flex items-center justify-center font-bold text-[8px] text-slate-500 shrink-0">📍</div>

                <div className="text-center mb-8 border-b border-white/10 pb-5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sky-300/80 bg-white/10 rounded px-2.5 py-1">
                    WELCOME PLAN POSTER
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white mt-3 select-none leading-none">
                    {customTitle || 'Everyone is Welcome!'}
                  </h2>
                </div>

                {/* Ideas list embedded on canvas */}
                <div className="space-y-6">
                  {activePosterIdeas.length === 0 ? (
                    <div className="py-12 text-center text-xs text-white/50 border border-white/10 rounded-2xl italic">
                      Please select 3 brainstormed ideas from the Design Toolbox to preview.
                    </div>
                  ) : (
                    activePosterIdeas.map((idea, idx) => {
                      return (
                        <div 
                          key={idea.id}
                          className={`p-5 rounded-2xl border flex items-start gap-4 transition-transform duration-300 hover:scale-[1.015] ${currentTheme.card}`}
                        >
                          <div className="h-8 w-8 shrink-0 rounded-xl bg-white/10 text-white font-black flex items-center justify-center text-xs border border-white/15 select-none font-display shadow-inner">
                            0{idx + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-extrabold text-sm sm:text-base text-white leading-snug">
                              {idea.title}
                            </h4>
                            <p className="text-xs italic leading-relaxed text-slate-200 mt-1 opacity-80 font-sans">
                              {idea.description}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Poster signature area */}
                <div className="mt-8 border-t border-white/10 pt-5 flex justify-between items-center text-[10px] text-white/50 font-mono tracking-wide uppercase select-none">
                  <div>
                    <span>Created by: </span>
                    <strong className="text-sky-300">{creatorName || 'Inclusion Team'}</strong>
                  </div>
                  <span>Inclusion Program B1+</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* page footer actions navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm mt-8">
          <button
            onClick={handlePrevPage}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-xl transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Stage 4 (Quiz)</span>
          </button>

          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden md:inline">
            Stage 5 of 6 Completed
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
              <span>Stage 6: Reflection Passport</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
