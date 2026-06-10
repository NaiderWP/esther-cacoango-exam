import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Gauge, Sliders, Headphones } from 'lucide-react';

export default function LessonAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Initialize standard Audio
    const audio = new Audio('/mi_audio.mp3');
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    // Initial configuration
    audio.volume = volume;
    audio.playbackRate = speed;

    return () => {
      audio.pause();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Update parameters when controls change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Pause any ongoing SpeechSynthesis (global standard) before playing master audio
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      audioRef.current.play().catch(err => {
        console.warn('Audio play failed, probably waiting for user gesture:', err);
      });
      setHasStarted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const seekValue = parseFloat(e.target.value);
    audioRef.current.currentTime = seekValue;
    setCurrentTime(seekValue);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleRestart = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    setCurrentTime(0);
    if (!isPlaying) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <div className="bg-gradient-to-r from-sky-900 to-indigo-950 text-white rounded-3xl p-5 shadow-lg border border-indigo-900/40 relative overflow-hidden mb-8">
      {/* Decorative background visual elements */}
      <div className="absolute top-0 right-0 h-32 w-32 bg-sky-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 bg-indigo-505/10 rounded-full blur-3xl" />

      <div className="relative flex flex-col md:flex-row items-center gap-5 justify-between">
        {/* Title / Description info block */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center text-sky-300 border border-white/15 shrink-0 shadow-inner">
            <Headphones className={`h-6 w-6 ${isPlaying ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase tracking-widest font-black text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-900/50">Audio Class Lesson</span>
              {isPlaying && (
                <span className="flex gap-0.5 items-end justify-center h-2.5">
                  <span className="w-0.5 h-full bg-emerald-400 animate-pulse" />
                  <span className="w-0.5 h-2/3 bg-emerald-400 animate-pulse delay-75" />
                  <span className="w-0.5 h-4/5 bg-emerald-400 animate-pulse delay-150" />
                </span>
              )}
            </div>
            <h3 className="text-sm font-black text-white mt-0.5 tracking-tight font-display sm:text-base">
              Listen to the Complete Teenager Monologues Track
            </h3>
            <p className="text-[11px] text-sky-200/70 font-medium font-sans">
              Recorded high-fidelity audio (Zainab, Femi, Hanna & Adam combined)
            </p>
          </div>
        </div>

        {/* Real-time player deck controls */}
        <div className="w-full md:flex-1 max-w-lg flex flex-col gap-2.5">
          {/* Progress Seek bar and timings */}
          <div className="flex items-center gap-3 w-full">
            <span className="text-[10px] font-mono text-sky-300 w-10 text-right select-none">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 accent-sky-400 bg-indigo-900/65 h-1.5 rounded-lg cursor-pointer transition-all focus:outline-none"
            />
            <span className="text-[10px] font-mono text-sky-300 w-10 select-none">
              {formatTime(duration || 180)}
            </span>
          </div>

          {/* Action trigger toolbars */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Play, Pause, Restart buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                id="lesson-audio-play-button"
                className={`h-9 px-4 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
                  isPlaying 
                    ? 'bg-rose-500 text-white hover:bg-rose-600' 
                    : 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                }`}
              >
                {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-slate-950" />}
                <span>{isPlaying ? 'Pause' : 'Play Lesson Audio'}</span>
              </button>

              <button
                onClick={handleRestart}
                id="lesson-audio-restart-button"
                title="Restart Audio"
                className="h-9 w-9 bg-white/10 text-white hover:bg-white/20 border border-white/15 rounded-xl flex items-center justify-center transition-all cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Speeds and Volumes slider */}
            <div className="flex items-center gap-4 flex-wrap">
              {/* Playback speed selector */}
              <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-xl border border-white/10">
                <Gauge className="h-3.5 w-3.5 text-sky-300" />
                <select
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="bg-transparent text-[11px] font-extrabold text-sky-200 focus:outline-none cursor-pointer"
                >
                  <option value={0.8} className="text-slate-900">0.8x (Slower)</option>
                  <option value={1.0} className="text-slate-900">1.0x (Normal)</option>
                  <option value={1.2} className="text-slate-900">1.2x (Faster)</option>
                </select>
              </div>

              {/* Speaker volume control */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={toggleMute}
                  className="text-sky-300 hover:text-white transition-colors cursor-pointer"
                >
                  {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    setIsMuted(false);
                  }}
                  className="w-16 accent-sky-450 h-1 bg-white/20 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
