import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pickaxe, Lightbulb, Compass, Star } from 'lucide-react';
import { sound } from '../utils/audio';

interface GameMinecraftProps {
  onComplete: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function GameMinecraft({ onComplete }: GameMinecraftProps) {
  const [clicks, setClicks] = useState<number>(0);
  const targetClicks = 12;
  const [particles, setParticles] = useState<Particle[]>([]);
  const [particleId, setParticleId] = useState<number>(0);
  const [isBroken, setIsBroken] = useState<boolean>(false);

  const handleBlockClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isBroken) return;

    sound.playHit();
    const nextClicks = clicks + 1;
    setClicks(nextClicks);

    // Get click coordinates relative to target element to spawn debris
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Generate cute cubical pixel particles
    const newParticles: Particle[] = Array.from({ length: 6 }).map((_, i) => ({
      id: particleId + i,
      x: clickX,
      y: clickY,
      color: i % 2 === 0 ? '#4ade80' : '#854d0e', // Grass green or Dirt brown
    }));

    setParticleId((prev) => prev + 6);
    setParticles((prev) => [...prev, ...newParticles]);

    // Clean up particles
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.some((np) => np.id === p.id)));
    }, 800);

    // Turn complete when threshold met
    if (nextClicks >= targetClicks) {
      setIsBroken(true);
      sound.playSuccess();
    }
  };

  // Determine crack stage based on progress
  const progressRatio = clicks / targetClicks;
  let crackStage = 0;
  if (progressRatio >= 0.75) crackStage = 3;
  else if (progressRatio >= 0.5) crackStage = 2;
  else if (progressRatio >= 0.25) crackStage = 1;

  return (
    <div className="relative min-h-screen bg-[#14532d] overflow-hidden flex flex-col items-center justify-between p-4 md:p-8 font-mono text-white">
      {/* Border Outline to simulate Minecraft Inventory interface */}
      <div className="absolute inset-4 border-4 border-[#3f3f3f] bg-[#1e1e1e]/20 pointer-events-none rounded-xl" />

      {/* Header Info */}
      <div className="w-full max-w-xl text-center z-10 pt-6">
        <div className="flex justify-center gap-1.5 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
          ))}
        </div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-green-400 uppercase drop-shadow-[0_2px_0_rgba(0,0,0,1)]">
          NIVO 1: Minecraft Blok
        </h2>
        <p className="text-xs md:text-sm text-yellow-200 mt-2 bg-black/40 px-4 py-2 rounded-lg border border-yellow-500/30 inline-block font-sans">
          🔨 Lupaj po bloku pijucom da ga iskopaš i pronađeš prvu šahovsku figuru!
        </p>
      </div>

      {/* Central Block Mining Stage */}
      <div className="flex-1 flex flex-col items-center justify-center relative w-full max-w-lg z-10 my-6">
        <AnimatePresence>
          {!isBroken ? (
            <div className="relative flex flex-col items-center select-none">
              {/* Floating Instructions */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: -8 }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
                className="mb-8 text-sm font-bold text-emerald-300 flex items-center gap-2 bg-[#2e2e2e]/90 px-3 py-1.5 rounded cursor-pointer border-b-2 border-slate-950"
              >
                <Pickaxe className="w-4 h-4 animate-bounce" />
                TAPKAJ DOLE BRZO!
              </motion.div>

              {/* Minecraft block 3D Isometric View */}
              <motion.div
                whileTap={{ scale: 0.93, rotate: [0, -1, 1, 0] }}
                onClick={handleBlockClick}
                className="relative cursor-pointer w-48 h-48 group"
                id="minecraft-block"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                  {/* Grass Top */}
                  <polygon points="50,15 90,35 50,55 10,35" fill="#22c55e" className="group-hover:fill-[#4ade80] transition-colors" />
                  
                  {/* Side Grass Overhang Pixel style */}
                  <polygon points="10,35 30,45 30,55 50,55 50,35" fill="#15803d" opacity="0.4" />
                  <polygon points="90,35 70,45 70,55 50,55 50,35" fill="#15803d" opacity="0.6" />

                  {/* Left Mud Side */}
                  <polygon points="10,35 50,55 50,90 10,70" fill="#78350f" />
                  {/* Right Mud Side */}
                  <polygon points="50,55 90,35 90,70 50,90" fill="#451a03" />

                  {/* Dynamic Crack overlays based on progress */}
                  {crackStage >= 1 && (
                    <>
                      {/* Crack 1 */}
                      <path d="M 50 15 L 45 35 L 55 45" stroke="#1c1917" strokeWidth="2.5" fill="none" opacity="0.8" />
                      <path d="M 15 40 L 30 50 L 50 50" stroke="#1c1917" strokeWidth="2.5" fill="none" opacity="0.8" />
                    </>
                  )}
                  {crackStage >= 2 && (
                    <>
                      {/* Crack 2 */}
                      <path d="M 70 30 L 65 50 L 50 70" stroke="#1c1917" strokeWidth="2.5" fill="none" opacity="0.8" />
                      <path d="M 35 60 L 45 70 M 55 60 L 50 82" stroke="#1c1917" strokeWidth="3" fill="none" opacity="0.9" />
                    </>
                  )}
                  {crackStage >= 3 && (
                    <>
                      {/* Heavy shatter cracks */}
                      <path d="M 40 25 L 55 30 L 75 42" stroke="#0c0a09" strokeWidth="4" fill="none" opacity="0.95" />
                      <path d="M 20 62 L 50 55 L 80 65" stroke="#0c0a09" strokeWidth="4" fill="none" opacity="0.95" />
                    </>
                  )}
                </svg>

                {/* Particle Emitter overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {particles.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ x: p.x, y: p.y, scale: 1.5, opacity: 1 }}
                      animate={{
                        x: p.x + (Math.random() * 120 - 60),
                        y: p.y + (Math.random() * -100 - 40),
                        rotate: Math.random() * 360,
                        scale: 0.1,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        width: '12px',
                        height: '12px',
                        backgroundColor: p.color,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Interactive Tool Tip Tip */}
              <div className="text-xs text-sky-200 mt-6 bg-[#2a2a2a]/80 px-3 py-1 rounded border border-[#555] flex items-center gap-1.5 font-sans">
                <Lightbulb className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                <span>Svakim klikom, blok puca više i više!</span>
              </div>
            </div>
          ) : (
            /* Revealed Item Card */
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="bg-[#27272a] p-6 rounded-2xl border-4 border-yellow-500 shadow-2xl text-center max-w-sm flex flex-col items-center"
            >
              <div className="inline-block p-4 rounded-full bg-yellow-500/20 text-yellow-400 mb-4 animate-bounce">
                {/* Golden Knight Chess Piece SVG */}
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-yellow-400">
                  <path d="M19,22H5V20H19V22M17,12C17,14 15.5,15.5 13.5,16.5C12.5,17 11.5,17 10.5,17C8.5,17 7,16 6,14.5C5.5,13.5 5.5,12 5.5,11C5.5,10 6,8.5 7,7.5C8,6.5 9,6 10,6C11,6 12,6.5 12.5,7.5M10.5,2C8,2 6,4 6,6.5C6,7 6.2,7.5 6.5,8C7.5,7.5 8.5,7 9.5,7C10.5,7 11.5,7.5 12,8C12.5,8.5 13,9.5 13,10.5C13,11.5 12.5,12 12,12.5C13,13.5 14,15 15,14C16,13 16.5,11.5 16.5,10C16.5,7 14.5,4.5 12,3.5C11.5,3 11,2 10.5,2Z" />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-yellow-400 uppercase tracking-widest">
                OSLOBOĐEN VITEZ! 🛡️
              </h3>
              <p className="text-sm text-slate-300 font-sans mt-3 px-2 leading-relaxed">
                Bravo! Razbio si Minecraft blok i oslobodio <strong>Zlatnog Šahovskog Viteza</strong>! On je otkrio prvu tajnu: party počinje u subotu!
              </p>

              <button
                onClick={onComplete}
                className="mt-6 px-6 py-2.5 rounded bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold border-b-4 border-yellow-700 cursor-pointer active:scale-95 transition-all text-sm font-mono tracking-wider w-full"
              >
                PROĐI KROZ KAPIJU &gt;&gt;
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress Footer Panel */}
      <div className="w-full max-w-md z-10 bg-[#2d2d2d]/90 p-4 rounded-xl border-2 border-[#555] mb-6 shadow-md shadow-black/40">
        <div className="flex justify-between text-xs mb-1.5 font-semibold text-slate-300">
          <span>Tvoj napredak iskopavanja:</span>
          <span className="text-yellow-400 font-mono font-bold">
            {clicks}/{targetClicks} ({Math.round((clicks / targetClicks) * 100)}%)
          </span>
        </div>
        
        {/* Retro health bar / durability bar */}
        <div className="w-full h-5 bg-[#1e1e1e] border-2 border-[#555] rounded-md overflow-hidden p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 rounded-sm"
            style={{ width: `${Math.min((clicks / targetClicks) * 100, 100)}%` }}
            animate={{ width: `${(clicks / targetClicks) * 100}%` }}
            transition={{ type: 'spring', stiffness: 80 }}
          />
        </div>
      </div>
    </div>
  );
}
