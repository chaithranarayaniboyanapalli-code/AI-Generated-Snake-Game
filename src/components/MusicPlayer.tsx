import React, { useState, useRef, useEffect } from "react";
import { DUMMY_TRACKS } from "../constants";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from "lucide-react";

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-md mx-auto relative">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Background Glow */}
      <div className="absolute -inset-2 bg-neon-magenta/10 rounded-3xl blur-2xl -z-10 animate-pulse"></div>

      <div className="bg-black/60 border border-white/10 rounded-2xl p-6 backdrop-blur-2xl">
        <div className="flex gap-6 items-center">
          <div className="relative shrink-0">
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 rounded-full overflow-hidden border-2 border-neon-magenta/50 shadow-[0_0_15px_rgba(255,0,255,0.3)]"
            >
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full border border-white/20"></div>
          </div>

          <div className="flex-1 overflow-hidden">
            <h3 className="text-xl font-bold text-white truncate neon-text-magenta glitch" data-text={currentTrack.title}>{currentTrack.title}</h3>
            <p className="text-neon-cyan text-[10px] font-mono uppercase tracking-[0.3em]">{currentTrack.artist}_SOURCE</p>
            
            <div className="mt-4 space-y-2">
              <div className="h-1 bg-white/5 rounded-none overflow-hidden border border-white/10">
                <motion.div 
                   className="h-full bg-neon-magenta shadow-[0_0_10px_#ff00ff]"
                   initial={{ width: 0 }}
                   animate={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] font-mono text-white/20 uppercase tracking-widest">
                <span className="animate-pulse">{isPlaying ? 'STREAMING...' : 'HALTED'}</span>
                <span>PACKET {currentTrackIndex + 1}/{DUMMY_TRACKS.length}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={handlePrev} className="text-white/60 hover:text-neon-cyan transition-colors">
              <SkipBack size={24} />
            </button>
            <button 
              onClick={handlePlayPause}
              className="w-12 h-12 rounded-full bg-neon-magenta flex items-center justify-center shadow-[0_0_15px_rgba(255,0,255,0.4)] hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" className="ml-1" />}
            </button>
            <button onClick={handleNext} className="text-white/60 hover:text-neon-cyan transition-colors">
              <SkipForward size={24} />
            </button>
          </div>

          <div className="flex items-center gap-2 group">
            <Volume2 size={16} className="text-white/40 group-hover:text-neon-magenta transition-colors" />
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-neon-magenta hover:bg-white/20"
            />
          </div>
        </div>
      </div>
      
      {/* Visualizer bars placeholder */}
      <div className="mt-4 flex justify-between items-end h-8 gap-0.5 px-4 opacity-50">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [10, 30, 15, 25, 10][i % 5] : 4 
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatType: "reverse",
              delay: i * 0.05
            }}
            className="w-full bg-neon-magenta/50 rounded-t-sm"
          />
        ))}
      </div>
    </div>
  );
}
