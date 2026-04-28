import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Circle, RotateCcw } from "lucide-react";

type Player = "X" | "O" | null;

export default function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<{ player: Player; line: number[] | null }>( { player: null, line: null });

  const calculateWinner = (squares: Player[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { player: squares[a], line: lines[i] };
      }
    }
    if (squares.every(s => s !== null)) return { player: "DRAW" as any, line: null };
    return { player: null, line: null };
  };

  const handleClick = (i: number) => {
    if (winner.player || board[i]) return;
    const nextBoard = [...board];
    nextBoard[i] = isXNext ? "X" : "O";
    setBoard(nextBoard);
    setIsXNext(!isXNext);
    
    const winResult = calculateWinner(nextBoard);
    if (winResult.player) {
      setWinner(winResult);
    }
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner({ player: null, line: null });
  };

  return (
    <div className="relative group w-full max-w-[400px]">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-magenta via-neon-cyan to-neon-magenta rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
      
      <div className="relative bg-black/80 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">PRIORITY_PTR</span>
            <div className={`text-2xl font-bold font-mono tracking-tighter ${isXNext ? 'text-neon-cyan' : 'text-neon-magenta'}`}>
              ENTITY_{isXNext ? '0xX' : '0xO'}
            </div>
          </div>
          <button 
            onClick={reset}
            className="p-3 rounded bg-white/5 border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-all text-[10px] font-mono tracking-widest uppercase"
          >
            FLUSH_CELLS
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 aspect-square">
          {board.map((square, i) => {
            const isWinningSquare = winner.line?.includes(i);
            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className={`relative aspect-square rounded-none bg-black/40 border transition-all duration-300 flex items-center justify-center
                  ${!square && !winner.player ? 'border-white/10 hover:border-neon-cyan/50 cursor-pointer shadow-inner' : 'border-white/5 cursor-default'}
                  ${isWinningSquare ? 'border-neon-lime shadow-[0_0_25px_rgba(57,255,20,0.3)] bg-neon-lime/5' : ''}
                `}
              >
                <AnimatePresence>
                  {square === "X" && (
                    <motion.div
                      initial={{ scale: 0, rotate: -90, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      className="text-neon-cyan drop-shadow-[0_0_12px_#00f3ff]"
                    >
                      <X size={54} strokeWidth={4} />
                    </motion.div>
                  )}
                  {square === "O" && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-neon-magenta drop-shadow-[0_0_12px_#ff00ff]"
                    >
                      <Circle size={48} strokeWidth={4} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {winner.player && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 p-6 rounded bg-black border-2 border-neon-lime text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-neon-lime/5 animate-pulse" />
              <h3 className="text-[10px] font-mono uppercase tracking-[0.5em] text-neon-lime/60 mb-2">INTEGRITY_CHECK_COMPLETE</h3>
              <div className={`text-3xl font-bold tracking-tighter glitch glitch-active ${winner.player === 'DRAW' ? 'text-white' : winner.player === 'X' ? 'neon-text-cyan' : 'neon-text-magenta'}`} data-text={winner.player === 'DRAW' ? 'NULL_RESULT' : `ENTITY_${winner.player}_RECOGNIZED`}>
                {winner.player === 'DRAW' ? 'NULL_RESULT' : `ENTITY_${winner.player}_RECOGNIZED`}
              </div>
              <button
                onClick={reset}
                className="mt-6 text-[11px] font-mono text-white/40 uppercase tracking-[0.4em] hover:text-white transition-colors cursor-pointer border border-white/10 px-4 py-2"
              >
                // RE_INITIALIZE //
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
           <div>Local PvP Mode</div>
           <div>Kernel v2.0</div>
        </div>
      </div>
    </div>
  );
}
