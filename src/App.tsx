/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import SnakeGame from "./components/SnakeGame";
import MusicPlayer from "./components/MusicPlayer";
import TicTacToe from "./components/TicTacToe";
import PatternMemory from "./components/PatternMemory";
import PixelJump from "./components/PixelJump";
import NeonGrid from "./components/NeonGrid";
import { motion, AnimatePresence } from "motion/react";
import { Music, Gamepad2, Settings, Github, Hash, ChevronRight } from "lucide-react";

type GameType = "SNAKE" | "TIC_TAC_TOE" | "PATTERN" | "RUNNER";

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [activeGame, setActiveGame] = useState<GameType>("SNAKE");

  return (
    <div className="min-h-screen font-sans bg-black">
      <NeonGrid />
      <div className="scanline" />
      <div className="noise" />

      {/* Header */}
      <header className="px-8 py-4 flex justify-between items-center border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-50 overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-neon-magenta flex items-center justify-center shadow-[0_0_15px_rgba(255,0,255,0.4)] animate-pulse">
            <Gamepad2 className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tighter uppercase glitch glitch-active neon-text-magenta" data-text="NEURAL_CORRUPTION">NEURAL_CORRUPTION</h1>
            <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">Kernel.panic(0x001) • [UNSTABLE_BUILD]</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-widest uppercase text-white/60">
          <a href="#" className="hover:text-neon-cyan transition-colors flex items-center gap-2 group">
            <Music size={14} className="group-hover:animate-bounce" /> DATA_STREAM
          </a>
          <a href="#" className="hover:text-neon-magenta transition-colors flex items-center gap-2 group">
            <Settings size={14} className="group-hover:rotate-90 transition-transform" /> OVERRIDE
          </a>
          <a href="#" className="text-neon-cyan hover:neon-text-cyan animate-pulse transition-colors font-bold">
             [X] BROADCAST_LINK
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-white/30 uppercase tracking-widest leading-tight">Session_State</span>
            <span className="text-sm font-mono text-neon-cyan tracking-tighter">{activeGame}_THREAD::ACTIVE</span>
          </div>
          <div className="w-8 h-8 rounded border border-white/20 bg-white/5 flex items-center justify-center overflow-hidden">
             <div className="w-4 h-0.5 bg-neon-magenta animate-spin"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        {/* Left Sidebar - Terminal Logs */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 bg-black/60 border border-white/5 rounded backdrop-blur-3xl shadow-[5px_5px_0px_#ff00ff22]"
          >
            <h2 className="text-xs font-mono text-neon-magenta uppercase tracking-[0.3em] mb-6 border-b border-white/5 pb-2">THREAD_SELECTOR</h2>
            <div className="space-y-3">
              <div 
                onClick={() => setActiveGame("SNAKE")}
                className={`flex justify-between items-center p-4 cursor-pointer transition-all border ${activeGame === "SNAKE" ? 'bg-neon-cyan/10 border-neon-cyan' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono ${activeGame === "SNAKE" ? "text-neon-cyan" : "text-white/20"}`}>0x1</span>
                  <span className="text-sm font-mono text-white/80 uppercase tracking-tighter">Snake_Engine</span>
                </div>
                {activeGame === "SNAKE" && <div className="w-1.5 h-3 bg-neon-cyan animate-pulse" />}
              </div>

              <div 
                onClick={() => setActiveGame("TIC_TAC_TOE")}
                className={`flex justify-between items-center p-4 cursor-pointer transition-all border ${activeGame === "TIC_TAC_TOE" ? 'bg-neon-magenta/10 border-neon-magenta' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono ${activeGame === "TIC_TAC_TOE" ? "text-neon-magenta" : "text-white/20"}`}>0x2</span>
                  <span className="text-sm font-mono text-white/80 uppercase tracking-tighter">Grid_Nexus</span>
                </div>
                {activeGame === "TIC_TAC_TOE" && <div className="w-1.5 h-3 bg-neon-magenta animate-pulse" />}
              </div>

              <div 
                onClick={() => setActiveGame("PATTERN")}
                className={`flex justify-between items-center p-4 cursor-pointer transition-all border ${activeGame === "PATTERN" ? 'bg-neon-lime/10 border-neon-lime' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono ${activeGame === "PATTERN" ? "text-neon-lime" : "text-white/20"}`}>0x3</span>
                  <span className="text-sm font-mono text-white/80 uppercase tracking-tighter">Neural_Seq</span>
                </div>
                {activeGame === "PATTERN" && <div className="w-1.5 h-3 bg-neon-lime animate-pulse" />}
              </div>

              <div 
                onClick={() => setActiveGame("RUNNER")}
                className={`flex justify-between items-center p-4 cursor-pointer transition-all border ${activeGame === "RUNNER" ? 'bg-white/10 border-white' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono ${activeGame === "RUNNER" ? "text-white" : "text-white/20"}`}>0x4</span>
                  <span className="text-sm font-mono text-white/80 uppercase tracking-tighter">Data_Runner</span>
                </div>
                {activeGame === "RUNNER" && <div className="w-1.5 h-3 bg-white animate-pulse" />}
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-3 text-neon-lime mb-4 uppercase tracking-[0.4em] text-[10px]">
                <Hash size={12} /> Console_Dump
              </div>
              <div className="p-4 bg-black/80 rounded border border-white/5 font-mono text-[10px] text-white/40 leading-relaxed overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10 animate-scanline" />
                {`> Initializing kernel...`} <br/>
                {`> Memory leak @ 0xFF0012`} <br/>
                <span className="text-neon-cyan">{`> Audio.buffer_overflow == false`}</span><br/>
                <span className="text-neon-magenta">{`> CSS.glitch_engine_v3::mounted`}</span><br/>
                {`> Waiting for user interaction...`}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center - Active Game */}
        <div className="lg:col-span-6 flex justify-center relative">
          <AnimatePresence mode="wait">
            {activeGame === "SNAKE" ? (
              <motion.div
                key="snake"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ type: "spring", damping: 20 }}
              >
                <SnakeGame onScoreChange={setCurrentScore} />
              </motion.div>
            ) : activeGame === "TIC_TAC_TOE" ? (
              <motion.div
                key="tictactoe"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ type: "spring", damping: 20 }}
              >
                <TicTacToe />
              </motion.div>
            ) : activeGame === "PATTERN" ? (
              <motion.div
                key="pattern"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ type: "spring", damping: 20 }}
              >
                <PatternMemory />
              </motion.div>
            ) : (
              <motion.div
                key="runner"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ type: "spring", damping: 20 }}
              >
                <PixelJump />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Sidebar - Music & Social */}
        <div className="lg:col-span-3 space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <MusicPlayer />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 bg-black/60 border border-white/5 rounded backdrop-blur-3xl"
          >
            <div className="flex items-center justify-between mb-6">
               <h2 className="text-xs font-mono text-neon-cyan uppercase tracking-[0.3em]">Neural_Rankings</h2>
               <span className="text-[10px] text-neon-magenta font-mono animate-pulse">ENCRYPTED</span>
            </div>
            <div className="space-y-4">
              {[
                { name: "ROOT_CMD", score: "66,666", color: "neon-magenta" },
                { name: "NULL_PTR", score: "42,102", color: "white/60" },
                { name: "GHO$T_MAC", score: "33,001", color: "white/60" }
              ].map((user, i) => (
                <div key={user.name} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <div className="flex items-center gap-3 text-white/50 font-mono">
                    <span className="text-neon-magenta">{i + 1}</span>
                    <span className={i === 0 ? "text-neon-cyan tracking-tighter" : "tracking-tighter"}>{user.name}</span>
                  </div>
                  <span className="font-mono text-white/30 text-[11px]">{user.score}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 px-8 py-2 border-t border-white/5 bg-black/90 backdrop-blur-md flex justify-between items-center z-50 font-mono text-[10px]">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-white/20">IP:</span>
            <span className="text-neon-cyan">127.0.0.1</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/20">MEM_LOAD:</span>
            <span className="text-neon-magenta">88.4%</span>
          </div>
        </div>
        
        <div className="text-white/20 tracking-[0.2em] uppercase overflow-hidden whitespace-nowrap">
          SYSTEM_OVERRIDE_ACTIVE // NO_RECOVERY_KEY_DETECTED // SESSION_{Date.now().toString(16).toUpperCase()}
        </div>
      </footer>
    </div>
  );
}


