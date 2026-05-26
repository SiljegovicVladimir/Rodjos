import { motion } from 'motion/react';
import { Play, ShieldAlert, Award, Compass, Gamepad2, Bike, LayoutGrid, Trophy } from 'lucide-react';
import { sound } from '../utils/audio';

interface IntroductionProps {
  onStart: () => void;
}

export default function Introduction({ onStart }: IntroductionProps) {
  const handleStart = () => {
    sound.playCoin();
    onStart();
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc] overflow-hidden flex flex-col items-center justify-between p-4 md:p-8">
      {/* Decorative Floating Clouds */}
      <div className="absolute top-10 left-10 w-24 h-12 bg-white/70 rounded-full blur-sm animate-pulse" />
      <div className="absolute top-24 right-16 w-36 h-16 bg-white/60 rounded-full blur-sm" style={{ animationDuration: '6s' }} />
      <div className="absolute top-1/3 left-4 w-16 h-8 bg-white/50 rounded-full blur-sm" />

      {/* Hero Header Area */}
      <div className="w-full max-w-2xl text-center z-10 pt-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="inline-block"
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-400 text-amber-950 font-mono text-xs font-bold uppercase tracking-wider shadow-sm border border-amber-300">
            ⭐ SPECIJALNA MISIJA ⭐
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold font-sans tracking-tight text-[#0f172a] mt-4 filter drop-shadow-sm leading-tight"
        >
          Rašin <span className="text-yellow-500 underline decoration-yellow-400 decoration-wavy">8. Rođendan!</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-xl text-slate-700 font-sans mt-3 px-4 leading-relaxed"
        >
          Pozvan si na uzbudljivu rođendansku avanturu u prirodi! Ali pazi... lokacija, vreme i tajne aktivnosti skriveni su iza tri zabavna izazova! 🤫
        </motion.p>
      </div>

      {/* Main Campaign Map (The Challenges List) */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="w-full max-w-3xl bg-white/95 backdrop-blur-md rounded-3xl p-6 md:p-8 my-8 shadow-xl border-4 border-emerald-400/80 z-10"
      >
        <h3 className="text-xl font-bold text-slate-800 mb-6 text-center flex items-center justify-center gap-2">
          <Gamepad2 className="text-emerald-500 animate-bounce" />
          Prođi tri nivoa da otključaš pozivnicu:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Level 1 */}
          <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-200 shadow-sm flex flex-col items-center text-center">
            <div className="absolute -top-3 left-4 bg-emerald-500 text-white font-mono text-xs font-bold px-2.5 py-0.5 rounded-full">
              NIVO 1
            </div>
            {/* Minecraft Block Isometric SVG representation */}
            <div className="w-16 h-16 my-3 relative flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-14 h-14 drop-shadow">
                {/* Top Face */}
                <polygon points="50,15 90,35 50,55 10,35" fill="#4ade80" />
                {/* Left Face */}
                <polygon points="10,35 50,55 50,90 10,70" fill="#854d0e" />
                {/* Right Face */}
                <polygon points="50,55 90,35 90,70 50,90" fill="#a16207" />
                {/* Pixelated cracks details */}
                <rect x="25" y="45" width="6" height="6" fill="#713f12" opacity="0.3"/>
                <rect x="65" y="45" width="6" height="6" fill="#713f12" opacity="0.3"/>
              </svg>
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Minecraft Ispitivanje</h4>
            <p className="text-xs text-slate-600 mt-1">Iskopaj travnati blok kuckanjem i pronađi sretnu rudu!</p>
          </div>

          {/* Level 2 */}
          <div className="relative bg-gradient-to-br from-blue-50 to-sky-50 rounded-2xl p-5 border border-sky-200 shadow-sm flex flex-col items-center text-center">
            <div className="absolute -top-3 left-4 bg-sky-500 text-white font-mono text-xs font-bold px-2.5 py-0.5 rounded-full">
              NIVO 2
            </div>
            <div className="w-16 h-16 my-3 text-sky-500 flex items-center justify-center bg-sky-100 rounded-full">
              <Bike className="w-10 h-10 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Savska Bicikla</h4>
            <p className="text-xs text-slate-600 mt-1">Dokotrljaj se biciklom po nasipu i skupi šahovske figure!</p>
          </div>

          {/* Level 3 */}
          <div className="relative bg-gradient-to-br from-[#fff1f2] to-[#ffe4e6] rounded-2xl p-5 border border-rose-200 shadow-sm flex flex-col items-center text-center">
            <div className="absolute -top-3 left-4 bg-rose-500 text-white font-mono text-xs font-bold px-2.5 py-0.5 rounded-full">
              NIVO 3
            </div>
            <div className="w-16 h-16 my-3 relative flex items-center justify-center">
              {/* Brawl stars style skull/star badge */}
              <div className="w-12 h-12 rounded-xl bg-rose-500 rotate-45 flex items-center justify-center shadow-md">
                <Trophy className="-rotate-45 text-amber-300 w-8 h-8" />
              </div>
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Brawl Stars Super!</h4>
            <p className="text-xs text-slate-600 mt-1">Napunio se Super! Aktiviraj ga da razbiješ oblake nad livadom!</p>
          </div>
        </div>
      </motion.div>

      {/* Button & Lawn footer */}
      <div className="w-full max-w-md text-center z-10 mb-12">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          id="btn-start-quest"
          className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-amber-950 font-sans font-bold text-lg md:text-xl shadow-lg shadow-amber-600/30 border-b-4 border-amber-700 transition-all flex items-center justify-center gap-3 cursor-pointer"
        >
          <Play fill="currentColor" className="w-5 h-5" />
          ZAPOČNI AVANTURU!
        </motion.button>
        <p className="text-xs font-mono text-blue-900 mt-3 font-semibold">
          Preporučeno: upali zvuk za retro efekte! 🔊
        </p>
      </div>

      {/* Pure CSS meadow grass graphic at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-10 md:h-14 bg-[#22c55e] border-t-4 border-[#4ade80] flex items-end justify-around z-0">
        <div className="w-1 h-3 bg-[#4ade80] rounded-t-full transform rotate-12" />
        <div className="w-1 h-4 bg-[#4ade80] rounded-t-full transform -rotate-12" />
        <div className="w-1 h-3 bg-[#4ade80] rounded-t-full" />
        <div className="w-1 h-5 bg-[#4ade80] rounded-t-full transform rotate-6" />
        <div className="w-1 h-2 bg-[#4ade80] rounded-t-full transform -rotate-6" />
      </div>
    </div>
  );
}
