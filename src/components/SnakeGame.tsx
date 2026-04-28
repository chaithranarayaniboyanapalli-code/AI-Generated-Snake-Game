import React, { useEffect, useRef, useState, useCallback } from "react";
import { Point, Direction } from "../types";
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from "../constants";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, RefreshCw, Play, Pause } from "lucide-react";

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("snake-high-score");
    return saved ? parseInt(saved, 10) : 0;
  });

  const nextDirection = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't land on snake
      const onSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirection.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    onScoreChange(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") nextDirection.current = "UP";
          break;
        case "ArrowDown":
          if (direction !== "UP") nextDirection.current = "DOWN";
          break;
        case "ArrowLeft":
          if (direction !== "RIGHT") nextDirection.current = "LEFT";
          break;
        case "ArrowRight":
          if (direction !== "LEFT") nextDirection.current = "RIGHT";
          break;
        case " ":
          setIsPaused((prev) => !prev);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const currentDir = nextDirection.current;
        setDirection(currentDir);

        const newHead = { ...head };
        if (currentDir === "UP") newHead.y -= 1;
        if (currentDir === "DOWN") newHead.y += 1;
        if (currentDir === "LEFT") newHead.x -= 1;
        if (currentDir === "RIGHT") newHead.x += 1;

        // Collision logic
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE ||
          prevSnake.some((s) => s.x === newHead.x && s.y === newHead.y)
        ) {
          setIsGameOver(true);
          if (score > highScore) {
            setHighScore(score);
            localStorage.setItem("snake-high-score", score.toString());
          }
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          onScoreChange(newScore);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [food, isGameOver, isPaused, score, highScore, onScoreChange, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid
    ctx.strokeStyle = "rgba(0, 243, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
       ctx.beginPath();
       ctx.moveTo(i * cellSize, 0);
       ctx.lineTo(i * cellSize, canvas.height);
       ctx.stroke();
       ctx.beginPath();
       ctx.moveTo(0, i * cellSize);
       ctx.lineTo(canvas.width, i * cellSize);
       ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#00f3ff" : "#00a8b1";
      ctx.shadowBlur = index === 0 ? 15 : 0;
      ctx.shadowColor = "#00f3ff";
      ctx.fillRect(segment.x * cellSize + 2, segment.y * cellSize + 2, cellSize - 4, cellSize - 4);
    });

    // Draw Food
    ctx.fillStyle = "#ff00ff";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff00ff";
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-cyan rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative bg-black/80 border border-white/10 rounded-lg p-4 backdrop-blur-xl">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-neon-lime" />
            <span className="font-mono text-sm uppercase tracking-tighter text-white/50">High Score: <span className="text-neon-lime font-bold">{highScore}</span></span>
          </div>
          <div className="font-mono text-xl font-bold neon-text-cyan">{score.toString().padStart(4, '0')}</div>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            className="rounded border border-white/5 bg-black"
          />

          <AnimatePresence>
            {(isGameOver || isPaused) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm rounded"
              >
                {isGameOver ? (
                  <div className="text-center p-6 bg-black/80 border border-neon-magenta rounded-lg shadow-[0_0_20px_rgba(255,0,255,0.3)]">
                    <h2 className="text-3xl font-bold text-neon-magenta mb-4 tracking-tighter uppercase glitch glitch-active" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                    <p className="text-white/70 mb-6 font-mono text-sm uppercase tracking-widest">Score_Recovered: {score}</p>
                    <button
                      onClick={resetGame}
                      className="flex items-center justify-center gap-2 px-8 py-3 bg-neon-magenta text-black font-bold rounded uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                    >
                      <RefreshCw size={18} />
                      REBOOT_SYSTEM
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <h2 className="text-5xl font-bold text-neon-cyan mb-8 tracking-[0.2em] uppercase neon-text-cyan flex items-center justify-center gap-4 glitch glitch-active" data-text="SUSPENDED">
                      SUSPENDED
                    </h2>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="px-10 py-3 border-2 border-neon-cyan text-neon-cyan font-bold rounded-none uppercase tracking-[0.3em] hover:bg-neon-cyan hover:text-black transition-all group"
                    >
                      <span className="flex items-center gap-3">
                         EXECUTE_THREAD [Space]
                      </span>
                    </button>
                    {!isGameOver && snake.length > 3 && (
                       <button
                       onClick={resetGame}
                       className="mt-6 text-white/40 hover:text-neon-magenta transition-colors uppercase text-[10px] tracking-widest block mx-auto font-mono"
                     >
                       // PURGE_MEMORY
                     </button>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-[10px] text-white/30 font-mono uppercase tracking-widest">
           <div>Arrows - Move</div>
           <div className="text-right">Space - Pause</div>
        </div>
      </div>
    </div>
  );
}
