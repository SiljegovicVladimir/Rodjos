import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
import { Bike, Sparkles, Navigation, Award, Volume2, ArrowUpCircle } from 'lucide-react';
import { sound } from '../utils/audio';

interface GameBicycleProps {
  onComplete: () => void;
}

interface Obstacle {
  x: number;
  width: number;
  height: number;
  passed: boolean;
  type: 'fence' | 'puddle' | 'mud';
}

interface Collectible {
  x: number;
  y: number;
  type: 'gem' | 'chess' | 'star';
  collected: boolean;
  points: number;
}

export default function GameBicycle({ onComplete }: GameBicycleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Game States
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'gameover' | 'victory'>('ready');
  const [distance, setDistance] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    return parseInt(localStorage.getItem('rasa_bicycle_highscore') || '0', 10);
  });

  const targetDistance = 1000; // Finish line in meters

  // Ref for mutable gameplay loop states (to prevent react stale closures inside RequestAnimationFrame)
  const stateRef = useRef({
    distance: 0,
    score: 0,
    bikeY: 0,
    bikeVelocityY: 0,
    isJumping: false,
    obstacles: [] as Obstacle[],
    collectibles: [] as Collectible[],
    bgScroll: 0,
    width: 800,
    height: 350,
    time: 0,
  });

  // Safe sizing setup
  useLayoutEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (container && canvas) {
        const dpr = window.devicePixelRatio || 1;
        const width = container.clientWidth;
        const height = Math.min(350, container.clientHeight || 350);
        
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        stateRef.current.width = width;
        stateRef.current.height = height;
      }
    };

    handleResize();
    const observer = new ResizeObserver(() => handleResize());
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Jump controller
  const triggerJump = () => {
    if (gameState !== 'playing') return;
    const cache = stateRef.current;
    if (!cache.isJumping) {
      cache.bikeVelocityY = -11.5; // Jump strength
      cache.isJumping = true;
      sound.playJump();
    }
  };

  // Keyboard binding
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (gameState === 'playing') {
          triggerJump();
        } else if (gameState === 'ready') {
          startGame();
        } else if (gameState === 'gameover') {
          startGame();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Start / re-initialize physics
  const startGame = () => {
    sound.playCoin();
    setDistance(0);
    setScore(0);
    setGameState('playing');

    const cache = stateRef.current;
    cache.distance = 0;
    cache.score = 0;
    cache.bikeY = 0;
    cache.bikeVelocityY = 0;
    cache.isJumping = false;
    cache.bgScroll = 0;
    cache.time = 0;

    // Pre-generate nice obstacles and collectibles
    const generatedObstacles: Obstacle[] = [];
    const generatedCollectibles: Collectible[] = [];

    // Spacing configuration
    let currentX = 500;
    for (let i = 0; i < 15; i++) {
      // Avoid placing everything super close
      currentX += 300 + Math.random() * 250;
      if (currentX > targetDistance + 200) break;

      const types: ('fence' | 'puddle' | 'mud')[] = ['fence', 'puddle', 'mud'];
      const currentType = types[Math.floor(Math.random() * types.length)];

      generatedObstacles.push({
        x: currentX,
        width: currentType === 'fence' ? 24 : 36,
        height: currentType === 'fence' ? 32 : 12,
        passed: false,
        type: currentType,
      });

      // Scatter collectibles on paths in arches or columns
      const itemTypes: ('gem' | 'chess' | 'star')[] = ['gem', 'chess', 'star'];
      const pointValues = { gem: 15, chess: 30, star: 10 };
      const chosenType = itemTypes[Math.floor(Math.random() * itemTypes.length)];

      for (let j = 0; j < 3; j++) {
        generatedCollectibles.push({
          x: currentX - 120 + j * 45,
          y: chosenType === 'chess' ? 120 : 180 - Math.sin((j / 2) * Math.PI) * 50,
          type: chosenType,
          collected: false,
          points: pointValues[chosenType],
        });
      }
    }

    cache.obstacles = generatedObstacles;
    cache.collectibles = generatedCollectibles;
  };

  // Main Canvas Rendering and Animation updates loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gameLoop = () => {
      const cache = stateRef.current;
      cache.time += 1;

      // Update resolution matching
      const dpr = window.devicePixelRatio || 1;
      ctx.save();
      ctx.scale(dpr, dpr);

      // CLEAR canvas: nice summer sky fade
      const skyGrad = ctx.createLinearGradient(0, 0, 0, cache.height);
      skyGrad.addColorStop(0, '#7dd3fc');
      skyGrad.addColorStop(0.6, '#bae6fd');
      skyGrad.addColorStop(1, '#e2f1f9');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, cache.width, cache.height);

      // DRAW background hills
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      // Sava river embankment visual curves
      ctx.moveTo(0, cache.height);
      for (let x = 0; x <= cache.width; x += 10) {
        const hillY = cache.height - 75 + Math.sin((x + cache.bgScroll) * 0.005) * 12;
        ctx.lineTo(x, hillY);
      }
      ctx.lineTo(cache.width, cache.height);
      ctx.closePath();
      ctx.fill();

      // DRAW Sava River water in distant background behind hill
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cache.width * 0.8, cache.height - 40, 160, 0, Math.PI * 2);
      ctx.fill();

      // Update distance scroll speeds
      if (cache.distance < targetDistance) {
        cache.distance += 2.5; // Progress forward
        cache.bgScroll += 2.2;
        setDistance(Math.min(Math.round(cache.distance), targetDistance));
      } else {
        // Victory!
        sound.playSuccess();
        setGameState('victory');
        ctx.restore();
        return;
      }

      // Physics: Bike Coordinates
      const groundY = cache.height - 70; // ground level
      cache.bikeVelocityY += 0.55; // gravity pull
      cache.bikeY += cache.bikeVelocityY;

      // Rest on ground check
      if (cache.bikeY >= groundY) {
        cache.bikeY = groundY;
        cache.bikeVelocityY = 0;
        cache.isJumping = false;
      }

      const bikeX = 130; // Fixed horizontally in side scroller

      // RENDER: Obstacles (Puddles, Mud, Boulders)
      cache.obstacles.forEach((obs) => {
        const obsScreenX = obs.x - cache.bgScroll + bikeX;

        // Render if visible
        if (obsScreenX > -50 && obsScreenX < cache.width + 100) {
          if (obs.type === 'fence') {
            // Draw a cute Minecraft style wooden fence
            ctx.fillStyle = '#78350f';
            ctx.fillRect(obsScreenX, groundY - obs.height, obs.width, obs.height);
            ctx.fillStyle = '#9a3412';
            ctx.fillRect(obsScreenX - 4, groundY - obs.height + 4, obs.width + 8, 5);
            ctx.fillRect(obsScreenX - 4, groundY - 12, obs.width + 8, 5);
          } else if (obs.type === 'puddle') {
            // Draw a cute blue water puddle
            ctx.fillStyle = '#38bdf8';
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = '#0284c7';
            ctx.beginPath();
            ctx.ellipse(obsScreenX + 18, groundY - 2, 18, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            // Mud pit/bump
            ctx.fillStyle = '#7c2d12';
            ctx.beginPath();
            ctx.arc(obsScreenX + 15, groundY - 1, 15, Math.PI, 0);
            ctx.fill();
          }
        }

        // Collision Check: simple bounding overlap box
        const bikeSize = 30;
        const bikeTop = cache.bikeY - bikeSize;
        const bikeBottom = cache.bikeY;

        if (
          obsScreenX > bikeX - 10 &&
          obsScreenX < bikeX + 30 &&
          bikeBottom >= groundY - obs.height &&
          !obs.passed
        ) {
          // Crashed!
          sound.playHit();
          setGameState('gameover');
          ctx.restore();
          return;
        }

        if (obsScreenX <= bikeX && !obs.passed) {
          obs.passed = true;
          cache.score += 50;
          setScore(cache.score);
        }
      });

      // RENDER & COLLISION: Collectibles (Gems, chess pieces)
      cache.collectibles.forEach((item) => {
        if (item.collected) return;

        const itemScreenX = item.x - cache.bgScroll + bikeX;
        if (itemScreenX > -50 && itemScreenX < cache.width + 50) {
          const bounce = Math.sin((cache.time * 0.1) + item.x) * 5;

          if (item.type === 'gem') {
            // Draw Brawl Stars purple glowing crystal gem
            ctx.fillStyle = '#a855f7';
            ctx.beginPath();
            ctx.moveTo(itemScreenX, item.y + bounce - 10);
            ctx.lineTo(itemScreenX + 8, item.y + bounce);
            ctx.lineTo(itemScreenX, item.y + bounce + 10);
            ctx.lineTo(itemScreenX - 8, item.y + bounce);
            ctx.closePath();
            ctx.fill();
            
            // Shininess spark lines
            ctx.fillStyle = '#f3e8ff';
            ctx.fillRect(itemScreenX - 1, item.y + bounce - 4, 2, 8);
          } else if (item.type === 'chess') {
            // Draw beautiful Chess Knight piece
            ctx.fillStyle = '#f8fafc';
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(itemScreenX, item.y + bounce - 6, 6, 0, Math.PI * 2);
            ctx.rect(itemScreenX - 4, item.y + bounce, 8, 10);
            ctx.fill();
            ctx.stroke();
          } else {
            // Stars
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(itemScreenX, item.y + bounce, 7, 0, Math.PI * 2);
            ctx.fill();
          }

          // Dist Collision
          const distY = Math.abs((item.y + bounce) - (cache.bikeY - 15));
          const distX = Math.abs(itemScreenX - bikeX);
          if (distX < 25 && distY < 35) {
            item.collected = true;
            cache.score += item.points;
            setScore(cache.score);
            sound.playCoin();
          }
        }
      });

      // RENDER: Bicycle Rider
      const bikeY = cache.bikeY;
      const wheelRot = cache.bgScroll * 0.15;

      // Draw shadow
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.beginPath();
      // Shrink shadow slightly if jumping
      const shadowRadius = 18 - Math.max(0, (groundY - bikeY) * 0.25);
      ctx.ellipse(bikeX + 10, groundY + 2, Math.max(5, shadowRadius), 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bicycle frame
      ctx.strokeStyle = '#f97316'; // Awesome fiery orange bike frame
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Wheels
      const tireSize = 13;
      const drawWheel = (wx: number, wy: number) => {
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(wx, wy, tireSize, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        // Draw spokes
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.lineTo(wx + Math.cos(a + wheelRot) * tireSize, wy + Math.sin(a + wheelRot) * tireSize);
          ctx.stroke();
        }
      };

      const backWheelX = bikeX - 14;
      const frontWheelX = bikeX + 32;
      const wheelsY = bikeY - tireSize;

      drawWheel(backWheelX, wheelsY);
      drawWheel(frontWheelX, wheelsY);

      // Connected Frame vectors
      ctx.strokeStyle = '#ef4444'; // Red-orange sport paint job
      ctx.beginPath();
      ctx.moveTo(backWheelX, wheelsY); // back axle
      ctx.lineTo(bikeX + 6, wheelsY);   // crank/pedal center
      ctx.lineTo(bikeX - 5, bikeY - 34);  // seat height
      ctx.lineTo(backWheelX, wheelsY); // down seat stay
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(bikeX - 5, bikeY - 34); // seat
      ctx.lineTo(bikeX + 22, bikeY - 36);  // top tube
      ctx.lineTo(bikeX + 27, wheelsY + 2);   // fork center / front axle
      ctx.lineTo(bikeX + 6, wheelsY);   // bottom bracket chain stay
      ctx.lineTo(bikeX + 22, bikeY - 36); // head tube diagonal
      ctx.stroke();

      // Fork and Handlebars
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(frontWheelX, wheelsY);
      ctx.lineTo(bikeX + 25, bikeY - 45); // handle stem
      ctx.lineTo(bikeX + 18, bikeY - 45); // handle bars grip
      ctx.stroke();

      // Cyclist body cartoon stick figure with helmet
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 4;
      // Head/helmet
      ctx.fillStyle = '#fbbf24'; // Yellow helmet
      ctx.beginPath();
      ctx.arc(bikeX + 10, bikeY - 55, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Torso
      ctx.beginPath();
      ctx.moveTo(bikeX + 10, bikeY - 49);
      ctx.lineTo(bikeX - 2, bikeY - 36);
      ctx.stroke();

      // Hands to handlebar
      ctx.beginPath();
      ctx.moveTo(bikeX - 2, bikeY - 36);
      ctx.lineTo(bikeX + 22, bikeY - 43);
      ctx.stroke();

      // Legs pedaling moving animation
      const pedalFact = Math.sin(cache.time * 0.15);
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(bikeX - 2, bikeY - 36); // hip
      ctx.lineTo(bikeX + 6 + pedalFact * 10, wheelsY - 8); // knee
      ctx.lineTo(bikeX + 6 - pedalFact * 5, wheelsY + pedalFact * 5); // foot on pedal
      ctx.stroke();

      ctx.restore();
      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animId);
  }, [gameState]);

  // Update high score if reached
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('rasa_bicycle_highscore', score.toString());
    }
  }, [score, highScore]);

  const handleNextLevel = () => {
    sound.playSuccess();
    onComplete();
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-sky-400 to-[#15803d] overflow-hidden flex flex-col justify-between p-4 md:p-8 font-sans text-slate-800">
      
      {/* HUD Info Area */}
      <div className="w-full max-w-2xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border-2 border-emerald-400 z-10">
        <div className="flex justify-between items-center flex-wrap gap-2 text-center md:text-left">
          <div>
            <h3 className="font-bold text-lg md:text-xl text-slate-800 flex items-center gap-2">
              <Bike className="text-orange-500 animate-bounce" />
              <span>NIVO 2: Savski Nasip 🚴‍♂️</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">Skoči preko prepreka i skupi Brawl dragulje & šahovske figure!</p>
          </div>
          <div className="flex gap-4 font-mono">
            <div className="bg-slate-100 px-3 py-1 rounded text-center border">
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Rezultat</span>
              <span className="font-bold text-orange-600 text-lg">{score}</span>
            </div>
            <div className="bg-slate-100 px-3 py-1 rounded text-center border">
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Najbolji</span>
              <span className="font-bold text-slate-700 text-lg">{highScore}</span>
            </div>
          </div>
        </div>

        {/* Progress along embankment */}
        <div className="mt-3">
          <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
            <span className="flex items-center gap-1">
              <Navigation className="w-3 h-3 text-emerald-600 rotate-45" /> Savski Nasip:
            </span>
            <span className="font-mono text-emerald-800">{distance}m / {targetDistance}m</span>
          </div>
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full transition-all duration-300" 
              style={{ width: `${(distance / targetDistance) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Physics / Game Stage */}
      <div ref={containerRef} className="flex-1 w-full max-w-4xl mx-auto bg-slate-200/50 rounded-2xl overflow-hidden relative shadow-inner my-6 border-4 border-white border-dashed min-h-[300px]">
        {gameState === 'ready' && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 z-20 text-white">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 }}
              className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-4 shadow-lg border-2 border-white cursor-pointer"
              onClick={startGame}
            >
              <Bike className="w-10 h-10 animate-pulse text-white" />
            </motion.div>
            <h4 className="text-2xl font-black uppercase tracking-wider text-yellow-300 drop-shadow">Pripremi se za vožnju!</h4>
            <p className="max-w-md text-sm mt-2 text-slate-100 bg-black/30 p-3 rounded-lg border border-white/10">
              Pritisni <strong>RAZMAKNICU</strong> ili tapni dugme ispod da preskočiš ograde i bare blata! 🌊
            </p>
            <button
              onClick={startGame}
              className="mt-6 px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full font-bold uppercase tracking-wider border-b-4 border-orange-700 hover:brightness-110 shadow-lg cursor-pointer text-slate-950 font-sans"
            >
              Pokreni Pedale! 🚴‍♂️
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-red-950/70 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 z-20 text-white">
            <h4 className="text-3xl font-black tracking-wider text-red-400 drop-shadow uppercase mb-2">Uh... upao si u baru! 🛁</h4>
            <p className="max-w-md text-slate-200 text-sm mb-6">Blato je preveliko, ali ne odustaj! Savski nasip je blizu, a Raša te tamo nestrpljivo čeka.</p>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-white text-rose-900 font-bold rounded-full border-b-4 border-slate-300 active:scale-95 transition hover:brightness-110 shadow-lg cursor-pointer font-sans"
            >
              Pokušaj ponovo 🔄
            </button>
          </div>
        )}

        {gameState === 'victory' && (
          <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 z-20 text-white">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-emerald-950 mb-4 animate-bounce">
              <Award className="w-10 h-10" />
            </div>
            <h4 className="text-3xl font-black uppercase text-yellow-400 tracking-wider">LIVADA JE NA VIDIKU! 🎯</h4>
            <p className="max-w-md text-sm text-emerald-100 mt-2 font-sans bg-emerald-900/50 p-3 rounded-lg border border-emerald-500/30">
              Stigao si na Savsku livadu! Usput si sakupio <strong>{score} poena</strong> i oslobodio drugu tajnu: <strong>početak je tačno u 12:00h!</strong> Ostala je još samo jedna super-igrica!
            </p>
            <button
              onClick={handleNextLevel}
              className="mt-6 px-8 py-3 bg-yellow-400 text-slate-900 font-bold rounded-lg border-b-4 border-yellow-600 active:scale-95 transition-all cursor-pointer font-mono tracking-wider shadow-lg"
            >
              TREĆI NIVO &gt;&gt;
            </button>
          </div>
        )}

        <canvas 
          ref={canvasRef} 
          onClick={triggerJump}
          className="block w-full h-full cursor-pointer touch-none"
        />
      </div>

      {/* Retro style control button for mobile devices */}
      <div className="w-full max-w-xs mx-auto z-10 mb-6 text-center">
        {gameState === 'playing' ? (
          <button
            onMouseDown={triggerJump}
            onTouchStart={(e) => {
              e.preventDefault();
              triggerJump();
            }}
            className="w-24 h-24 bg-red-500 hover:bg-red-400 active:scale-90 border-4 border-white text-white rounded-full flex flex-col items-center justify-center shadow-2xl mx-auto cursor-pointer animate-pulse select-none"
          >
            <ArrowUpCircle className="w-8 h-8" />
            <span className="text-[10px] font-bold uppercase mt-1">SKOČI!</span>
          </button>
        ) : (
          <p className="text-xs text-white/80 font-mono italic">
            Savet: prepreke su brže kako ideš dalje!
          </p>
        )}
      </div>
    </div>
  );
}
