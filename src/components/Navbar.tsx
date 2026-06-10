import { Sparkles, MessageCircle, Headphones, BookOpen, CheckSquare, Award, Compass } from 'lucide-react';
import React, { useEffect, useState } from 'react';

export default function Navbar() {
  const [currentPath, setCurrentPath] = useState('');
  const [progress, setProgress] = useState({
    leadin: false,
    listening1: false,
    vocabulary: false,
    listening2: false,
    welcomeplan: false,
    reflection: false,
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
      
      // Load progress indicators from localStorage
      const saved = {
        leadin: localStorage.getItem('progress_leadin') === 'true',
        listening1: localStorage.getItem('progress_listening1') === 'true',
        vocabulary: localStorage.getItem('progress_vocabulary') === 'true',
        listening2: localStorage.getItem('progress_listening2') === 'true',
        welcomeplan: localStorage.getItem('progress_welcomeplan') === 'true',
        reflection: localStorage.getItem('progress_reflection') === 'true',
      };
      setProgress(saved);
    }
  }, []);

  const navItems = [
    { name: '1. Lead-In', path: '/', icon: Compass, key: 'leadin' },
    { name: '2. Matching', path: '/listening-1', icon: Headphones, key: 'listening1' },
    { name: '3. Vocabulary', path: '/vocabulary', icon: BookOpen, key: 'vocabulary' },
    { name: '4. Questions', path: '/listening-2', icon: CheckSquare, key: 'listening2' },
    { name: '5. Poster Maker', path: '/welcome-plan', icon: Sparkles, key: 'welcomeplan' },
    { name: '6. Reflection', path: '/reflection', icon: Award, key: 'reflection' },
  ];

  const currentStepNum = navItems.findIndex((item) => {
    if (item.path === '/' && currentPath === '/') return true;
    if (item.path !== '/' && currentPath.startsWith(item.path)) return true;
    return false;
  }) + 1;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sky-100 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-150">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-gray-900 sm:text-base">
              Everyone is Welcome!
            </h1>
            <p className="text-[10px] font-medium text-sky-600 tracking-wider uppercase sm:text-xs">
              B1+ Digital Classroom Lesson
            </p>
          </div>
        </div>

        {/* Global Progress Hub */}
        <div className="hidden items-center gap-2 rounded-full border border-sky-100 bg-sky-50/50 px-4 py-1.5 text-xs font-semibold text-sky-800 lg:flex">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Your Progress:</span>
          <div className="flex gap-1 bg-white border border-sky-100 rounded-full px-2 py-0.5 shadow-sm">
            {navItems.map((item, idx) => {
              const isCompleted = (progress as any)[item.key];
              const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
              return (
                <div
                  key={item.key}
                  title={`${item.name} - ${isCompleted ? 'Completed' : 'Pending'}`}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-sky-600 ring-2 ring-sky-300 ring-offset-1 scale-110'
                      : isCompleted
                      ? 'bg-emerald-500'
                      : 'bg-gray-200'
                  }`}
                />
              );
            })}
          </div>
          <span className="ml-1 text-[11px] font-bold text-sky-700">
            {Object.values(progress).filter(Boolean).length}/6 Complete
          </span>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[11px] font-bold text-gray-500 bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
            <span>CEFR B1+</span>
          </div>
        </div>
      </div>

      {/* Pages Real Navigation tabs */}
      <div className="bg-gray-50/60 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 py-2 overflow-x-auto no-scrollbar scroll-smooth" aria-label="Lesson Stages">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
              const isCompleted = (progress as any)[item.key];

              return (
                <a
                  key={item.path}
                  href={item.path}
                  id={`nav-link-${item.key}`}
                  className={`flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap border ${
                    isActive
                      ? 'bg-white text-sky-600 border-sky-200 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 border-transparent hover:bg-gray-100/70'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-sky-500' : 'text-gray-400'}`} />
                  <span>{item.name}</span>
                  {isCompleted && (
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
