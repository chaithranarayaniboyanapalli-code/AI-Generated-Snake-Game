import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, RefreshCw } from "lucide-react";

export default function PixelJump() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<"IDLE" | "PLAYING" | "GAME_OVER">("IDLE");
  const [score, setScore] = useState(0);

  const gameRef = useRef({
    player: { y: 150, vy: 0, width: 20, height: 20, jumping: false },
    obstacles: [] as { x: number, width: number }[],
    speed: 5,
    frame: 0,
    score: 0
  });

  const jump = () => {
    if (!gameRef.current.player.jumping && gameState === "PLAYING") {
      gameRef.current.player.vy = -12;
      gameRef.current.player.jumping = true;
    }
  };

  const resetGame = () => {
    gameRef.current = {
      player: { y: 150, vy: 0, width: 20, height: 20, jumping: false },
      obstacles: [],
      speed: 5,
      frame: 0,
      score: 0
    };
    setScore(0);
    setGameState("PLAYING");
  };

  useEffect(() => {
    if (gameState !== "PLAYING") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const update = () => {
      const { player, obstacles, speed } = gameRef.current;

      // Gravity
      player.vy += 0.6;
      player.y += player.vy;

      if (player.y > 150) {
        player.y = 150;
        player.vy = 0;
        player.jumping = false;
      }

      // Obstacles
      gameRef.current.frame++;
      if (gameRef.current.frame % 100 === 0) {
        obstacles.push({ x: 400, width: 20 + Math.random() * 30 });
        gameRef.current.speed += 0.1;
      }

      gameRef.current.obstacles = obstacles.filter(o => {
        o.x -= speed;
        
        // Collision
        if (
          o.x < 50 + player.width &&
          o.x + o.width > 50 &&
          player.y + player.height > 150
        ) {
          setGameState("GAME_OVER");
        }

        return o.x + o.width > 0;
      });

      gameRef.current.score++;
      if (gameRef.current.frame % 10 === 0) {
        setScore(Math.floor(gameRef.current.score / 10));
      }

      // Draw
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, 400, 200);

      // Floor
      ctx.strokeStyle = "#00f3ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 170);
      ctx.lineTo(400, 170);
      ctx.stroke();

      // Scanlines on floor
      ctx.strokeStyle = "rgba(0, 243, 255, 0.2)";
      for(let i=0; i<400; i+=20) {
          ctx.beginPath();
          ctx.moveTo(i, 170);
          ctx.lineTo(i - 40, 200);
          ctx.stroke();
      }

      // Player
      ctx.fillStyle = "#ff00ff";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#ff00ff";
      ctx.fillRect(50, player.y, player.width, player.height);

      // Obstacles
      ctx.fillStyle = "#00f3ff";
      ctx.shadowColor = "#00f3ff";
      obstacles.forEach(o => {
        ctx.fillRect(o.x, 150, o.width, 20);
      });

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(animationFrameId);
  }, [gameState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === " ") {
        e.preventDefault();
        if (gameState === "IDLE" || gameState === "GAME_OVER") resetGame();
        else jump();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState]);

  return (
    <div className="relative group w-full max-w-[400px]">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-cyan rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
      
      <div className="relative bg-black/80 border border-white/10 rounded-lg p-6 backdrop-blur-xl pointer-events-auto" onClick={jump}>
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">Distance_Stream</span>
            <div className="text-2xl font-bold font-mono tracking-tighter text-neon-cyan">
              RUN_{score.toString().padStart(5, '0')}
            </div>
          </div>
        </div>

        <div className="relative bg-black rounded border border-white/5 overflow-hidden">
          <canvas ref={canvasRef} width={400} height={200} className="w-full h-auto" />
          
          <AnimatePresence>
            {(gameState === "IDLE" || gameState === "GAME_OVER") && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20"
              >
                <div className="text-center">
                   <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest glitch" data-text={gameState === "IDLE" ? "CORE_RUNNER" : "SYSTEM_CRASH"}>
                     {gameState === "IDLE" ? "CORE_RUNNER" : "SYSTEM_CRASH"}
                   </h3>
                   <p className="text-[10px] text-white/40 font-mono mb-6 uppercase tracking-[0.2em]">Press [UP] or Tap to Boot</p>
                   <button
                    onClick={(e) => { e.stopPropagation(); resetGame(); }}
                    className="p-3 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all"
                   >
                     <Zap size={20} />
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
           <div>Jump: Space / Up / Tap</div>
           <div>Velocity: {Math.floor(gameRef.current.speed * 10)}</div>
        </div>
      </div>
    </div>
  );
}
