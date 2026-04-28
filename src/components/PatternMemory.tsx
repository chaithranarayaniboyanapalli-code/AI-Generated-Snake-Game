import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Zap, RefreshCw } from "lucide-react";

export default function PatternMemory() {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [isDisplaying, setIsDisplaying] = useState(false);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [gameState, setGameState] = useState<"IDLE" | "PLAYING" | "GAME_OVER">("IDLE");
  const [score, setScore] = useState(0);

  const colors = [
    "border-neon-cyan bg-neon-cyan/20",
    "border-neon-magenta bg-neon-magenta/20",
    "border-neon-lime bg-neon-lime/20",
    "border-yellow-400 bg-yellow-400/20"
  ];

  const startGame = () => {
    const firstMove = Math.floor(Math.random() * 4);
    setSequence([firstMove]);
    setUserSequence([]);
    setGameState("PLAYING");
    setScore(0);
    playSequence([firstMove]);
  };

  const playSequence = useCallback(async (currentSeq: number[]) => {
    setIsDisplaying(true);
    for (let i = 0; i < currentSeq.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveButton(currentSeq[i]);
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveButton(null);
    }
    setIsDisplaying(false);
  }, []);

  const handleButtonClick = (index: number) => {
    if (isDisplaying || gameState !== "PLAYING") return;

    setActiveButton(index);
    setTimeout(() => setActiveButton(null), 200);

    const newUserSeq = [...userSequence, index];
    setUserSequence(newUserSeq);

    // Check correctness
    if (index !== sequence[newUserSeq.length - 1]) {
      setGameState("GAME_OVER");
      return;
    }

    if (newUserSeq.length === sequence.length) {
      setScore(prev => prev + 1);
      const nextSequence = [...sequence, Math.floor(Math.random() * 4)];
      setSequence(nextSequence);
      setUserSequence([]);
      setTimeout(() => playSequence(nextSequence), 1000);
    }
  };

  return (
    <div className="relative group w-full max-w-[400px]">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-lime via-neon-cyan to-neon-lime rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
      
      <div className="relative bg-black/80 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">Neural_Load</span>
            <div className="text-2xl font-bold font-mono tracking-tighter text-neon-lime">
              SCORE_{score.toString().padStart(3, '0')}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${gameState === 'PLAYING' ? 'bg-neon-lime animate-ping' : 'bg-white/10'}`} />
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{gameState}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 aspect-square">
          {[0, 1, 2, 3].map((i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleButtonClick(i)}
              className={`relative aspect-square border-2 transition-all duration-300 rounded
                ${colors[i]}
                ${activeButton === i ? 'opacity-100 scale-95 shadow-[0_0_30px_inherit]' : 'opacity-40'}
                ${isDisplaying ? 'cursor-default' : 'cursor-pointer hover:opacity-70'}
              `}
              style={{ boxShadow: activeButton === i ? `0 0 20px currentColor` : 'none' }}
            >
              {activeButton === i && (
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              )}
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {(gameState === "IDLE" || gameState === "GAME_OVER") && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm rounded-lg z-20"
            >
              <div className="text-center p-8 border border-white/10 bg-black/40 rounded">
                <h3 className="text-2xl font-bold text-white mb-6 tracking-tighter uppercase glitch" data-text={gameState === "IDLE" ? "INIT_SEQUENCE" : "SEQ_COLLAPSE"}>
                  {gameState === "IDLE" ? "INIT_SEQUENCE" : "SEQ_COLLAPSE"}
                </h3>
                <button
                  onClick={startGame}
                  className="px-8 py-3 bg-neon-lime text-black font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white transition-colors mx-auto"
                >
                  <Zap size={18} fill="black" />
                  {gameState === "IDLE" ? "BOOT" : "REBOOT"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
           <div>Cognitive Sync Mode</div>
           <div>Buffer: {sequence.length}</div>
        </div>
      </div>
    </div>
  );
}
