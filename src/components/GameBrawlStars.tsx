import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Trophy, Flame, Sparkles, Volume2 } from 'lucide-react';
import { sound } from '../utils/audio';

interface GameBrawlStarsProps {
  onComplete: () => void;
}

export default function GameBrawlStars({ onComplete }: GameBrawlStarsProps) {
  const [charge, setCharge] = useState<number>(0);
  const [highCharge, setHighCharge] = useState<boolean>(false);
  const [isBlasted, setIsBlasted] = useState<boolean>(false);
  const [shake, setShake] = useState<boolean>(false);
  const [messages, setMessages] = useState<string[]>([]);
  const targetCharge = 100;

  const handleSuperTap = () => {
    if (isBlasted) return;

    sound.playCoin();
    setShake(true);
    setTimeout(() => setShake(false), 80);

    const nextCharge = Math.min(charge + 6.5, targetCharge);
    setCharge(nextCharge);

    // Dynamic fun progress labels
    const funnyGreetings = [
      'BRAWL CHARGE!',
      'RAŠA POWER!',
      'GIGA BLAST!',
      'BRZE RUKE!',
      'MAGLA SE POVLAČI!',
      'SUPER AKCIJA!',
      'SKORO TAMO!'
    ];

    if (Math.random() > 0.4) {
      const tagLine = funnyGreetings[Math.floor(Math.random() * funnyGreetings.length)];
      setMessages((prev) => [...prev, tagLine].slice(-4)); // limit length
    }

    if (nextCharge >= 70) {
      setHighCharge(true);
    }

    if (nextCharge >= targetCharge) {
      setIsBlasted(true);
      sound.playExplosion();
    }
  };

  return (
    <div className={`relative min-h-screen bg-gradient-to-b from-[#1e1b4b] via-[#311042] to-[#1e1b4b] overflow-hidden flex flex-col items-center justify-between p-4 md:p-8 font-sans text-white transition-all duration-300 ${shake ? 'translate-x-1 translate-y-1 rotate-1' : ''}`}>
      {/* Sparkles trailing in background */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Header instructions */}
      <div className="w-full max-w-xl text-center z-10 pt-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/20 border border-rose-500/30 rounded-full text-rose-300 font-mono text-xs font-bold uppercase tracking-widest mb-3">
          <Flame className="w-4 h-4 text-rose-500 animate-pulse" /> FINALNI NIVO: SUPERSILA
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-yellow-400 drop-shadow-[0_4px_12px_rgba(234,179,8,0.3)]">
          Napunio se Super! 👑
        </h2>
        <p className="text-sm md:text-md text-slate-300 mt-2 px-4 leading-relaxed font-sans">
          Gusta slavljenička magla je prekrila planinski nasip! Tapkaj brzo na žuto <strong>BRAWL SUPER dugme</strong> da napuniš Rašinu ultimativnu supersilu i raščistiš maglu!
        </p>
      </div>

      {/* Central Interactive Blast Stage */}
      <div className="flex-1 flex flex-col items-center justify-center relative w-full max-w-lg z-10 my-4">
        <AnimatePresence>
          {!isBlasted ? (
            <div className="flex flex-col items-center relative select-none">
              
              {/* Spawning Floating Words above the button */}
              <div className="absolute -top-14 h-12 flex flex-col justify-end items-center pointer-events-none">
                {messages.map((m, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ y: 20, opacity: 0, scale: 0.5 }}
                    animate={{ y: -60 - idx * 10, opacity: 1, scale: 1.2 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute text-sm font-black text-rose-500 font-mono tracking-widest drop-shadow-[0_2px_0_rgba(0,0,0,1)] whitespace-nowrap bg-yellow-400 px-2 py-0.5 rounded border border-slate-900"
                  >
                    {m}
                  </motion.span>
                ))}
              </div>

              {/* Fog graphics around */}
              <div className="w-64 h-64 relative flex items-center justify-center">
                {/* Simulated clouds/fog that shrink as the charge increases */}
                <motion.div
                  style={{ scale: 1.4 - (charge / 120), opacity: 0.95 - (charge / 110) }}
                  className="absolute w-56 h-56 bg-gradient-to-br from-slate-200/90 to-purple-100/60 rounded-full blur-xl grid place-items-center"
                >
                  <span className="text-slate-800 text-xs font-bold font-mono uppercase tracking-widest bg-white/80 px-2 py-1 rounded">Rođendanska Magla</span>
                </motion.div>

                {/* Internal energy spark or trophy behind the fog */}
                <motion.div
                  animate={{ scale: [0.9, 1.1, 0.9], rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                  className="w-24 h-24 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-full flex items-center justify-center shadow-xl border-4 border-yellow-200 z-0 p-4"
                >
                  <Trophy className="w-12 h-12 text-amber-950" />
                </motion.div>
              </div>

              {/* Progress dial helper text */}
              <p className="text-xs text-yellow-300/80 font-mono mb-4 text-center">
                {charge >= 90 ? '🔥 SKORO JE GOTOVO, JOŠ PAR KLIKOVA!' : '⚡ KUCKRAJ BRZO DA NAPUNIŠ BATERIJU!'}
              </p>

              {/* Huge Brawl style SUPER key button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.88 }}
                onClick={handleSuperTap}
                id="brawl-super-button"
                className={`relative w-36 h-36 rounded-full flex items-center justify-center border-8 border-slate-950 shadow-2xl overflow-hidden cursor-pointer ${
                  highCharge 
                    ? 'bg-gradient-to-tr from-yellow-500 via-amber-400 to-yellow-300 animate-pulse' 
                    : 'bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-500'
                }`}
              >
                {/* Radiant light rotating lines in background of the button */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 pointer-events-none" />
                
                {/* Centered Skull icon or lighting bolt */}
                <div className="flex flex-col items-center select-none text-slate-950">
                  <Zap className={`w-14 h-14 ${highCharge ? 'text-amber-950 fill-amber-950 animate-bounce' : 'text-white'}`} />
                  <span className="text-xs font-black uppercase tracking-wider font-mono">
                    {highCharge ? 'SUPER!' : 'SUPER!'}
                  </span>
                </div>

                {/* SVG glowing circle border for energy charge level indicator */}
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                  <circle
                    cx="68"
                    cy="68"
                    r="58"
                    stroke={highCharge ? '#facc15' : '#fb7185'}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray="364"
                    strokeDashoffset={364 - (364 * charge) / 100}
                    className="transition-all duration-100"
                  />
                </svg>
              </motion.button>

            </div>
          ) : (
            /* Blast Animation Overlay leading to completion */
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="bg-slate-900 border-4 border-yellow-400 p-8 rounded-3xl text-center shadow-2xl max-w-sm flex flex-col items-center z-30"
            >
              <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-slate-950 mb-4 animate-bounce">
                <Sparkles className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-black text-yellow-400 uppercase tracking-widest text-[#0f172a] drop-shadow-md">
                MAGLA JE RAZBIJENA! 🎉
              </h3>
              <p className="text-sm text-slate-200 mt-3 font-sans leading-relaxed px-1">
                Bravo, legendo! Aktivirao si <strong>Rašin Giga-Super Blast</strong>! Vetar je oduvao svu maglu sa nasipa i konačno otkrio čarobnu livadu sa šatorom i hamokom!
              </p>

              <button
                onClick={onComplete}
                className="mt-6 px-8 py-3.5 bg-gradient-to-r from-yellow-400 to-amber-400 hover:from-yellow-300 hover:to-amber-300 text-slate-950 font-black rounded-xl border-b-4 border-yellow-600 cursor-pointer active:scale-95 transition-all w-full text-center tracking-wider font-mono"
              >
                OTVORI POZIVNICU! 💌
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress Footer bar */}
      <div className="w-full max-w-md z-10 bg-slate-900/80 p-4 rounded-xl border-2 border-slate-700/50 mb-6">
        <div className="flex justify-between text-xs mb-1 font-semibold text-slate-300 font-mono">
          <span>SUPERSILA KAPACITET:</span>
          <span className="text-yellow-400 font-bold">{Math.round(charge)}%</span>
        </div>
        <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <motion.div
            className="h-full bg-gradient-to-r from-rose-500 via-pink-500 to-yellow-400 rounded-full"
            style={{ width: `${charge}%` }}
          />
        </div>
      </div>
    </div>
  );
}
