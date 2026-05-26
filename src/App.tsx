import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Clock, Phone, Settings, X, Check, Copy, Share2, Volume2, VolumeX, Users, Swords, Gamepad2, Download, Lock, Sparkles, Trophy } from 'lucide-react';

// Interfaces
interface RSVPPlayer {
  id: string;
  name: string;
  skin: string;
  coming: boolean;
  registeredAt: string;
}

// Custom SVG Skins rendered pixelated
const SkinSteve = () => (
  <svg viewBox="0 0 8 8" className="w-12 h-12 select-none mx-auto" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="0" width="8" height="3" fill="#2c160a"/>
    <rect x="0" y="2" width="1" height="1" fill="#2c160a"/>
    <rect x="7" y="2" width="1" height="1" fill="#2c160a"/>
    <rect x="0" y="3" width="8" height="5" fill="#fbc393"/>
    <rect x="1" y="2" width="6" height="1" fill="#fbc393"/>
    <rect x="1" y="4" width="2" height="1" fill="#ffffff"/>
    <rect x="1" y="4" width="1" height="1" fill="#5c82ff"/>
    <rect x="5" y="4" width="2" height="1" fill="#ffffff"/>
    <rect x="6" y="4" width="1" height="1" fill="#5c82ff"/>
    <rect x="3" y="5" width="2" height="1" fill="#e09060"/>
    <rect x="2" y="6" width="4" height="1" fill="#503020"/>
  </svg>
);

const SkinCreeper = () => (
  <svg viewBox="0 0 8 8" className="w-12 h-12 select-none mx-auto" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="0" width="8" height="8" fill="#4fa432"/>
    <rect x="1" y="1" width="1" height="1" fill="#2c671a"/>
    <rect x="6" y="2" width="1" height="1" fill="#2c671a"/>
    <rect x="5" y="6" width="1" height="1" fill="#2c671a"/>
    <rect x="0" y="5" width="1" height="1" fill="#2c671a"/>
    <rect x="1" y="3" width="2" height="2" fill="#111111"/>
    <rect x="5" y="3" width="2" height="2" fill="#111111"/>
    <rect x="3" y="4" width="2" height="2" fill="#111111"/>
    <rect x="2" y="5" width="4" height="3" fill="#111111"/>
    <rect x="2" y="5" width="1" height="3" fill="#111111"/>
    <rect x="5" y="5" width="1" height="3" fill="#111111"/>
  </svg>
);

const SkinEnderman = () => (
  <svg viewBox="0 0 8 8" className="w-12 h-12 select-none mx-auto" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="0" width="8" height="8" fill="#181818"/>
    <rect x="2" y="1" width="1" height="1" fill="#0f0f0f"/>
    <rect x="6" y="3" width="1" height="1" fill="#0f0f0f"/>
    <rect x="1" y="4" width="2" height="1" fill="#d05df2"/>
    <rect x="2" y="4" width="1" height="1" fill="#ffd1ff"/>
    <rect x="5" y="4" width="2" height="1" fill="#d05df2"/>
    <rect x="5" y="4" width="1" height="1" fill="#ffd1ff"/>
  </svg>
);

const SkinZombie = () => (
  <svg viewBox="0 0 8 8" className="w-12 h-12 select-none mx-auto" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="0" width="8" height="1" fill="#123d24"/>
    <rect x="0" y="1" width="8" height="7" fill="#44855a"/>
    <rect x="1" y="3" width="2" height="1" fill="#f0f0f0"/>
    <rect x="1" y="3" width="1" height="1" fill="#1b4a2c"/>
    <rect x="5" y="3" width="2" height="1" fill="#f0f0f0"/>
    <rect x="6" y="3" width="1" height="1" fill="#1b4a2c"/>
    <rect x="3" y="5" width="2" height="1" fill="#1b4a2c"/>
    <rect x="2" y="6" width="4" height="1" fill="#123d24"/>
  </svg>
);

const SkinPig = () => (
  <svg viewBox="0 0 8 8" className="w-12 h-12 select-none mx-auto" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="0" width="8" height="8" fill="#f1959b"/>
    <rect x="1" y="1" width="1" height="1" fill="#e2747d"/>
    <rect x="5" y="2" width="1" height="1" fill="#e2747d"/>
    <rect x="0" y="3" width="2" height="1" fill="#ffffff"/>
    <rect x="1" y="3" width="1" height="1" fill="#000000"/>
    <rect x="6" y="3" width="2" height="1" fill="#ffffff"/>
    <rect x="6" y="3" width="1" height="1" fill="#000000"/>
    <rect x="2" y="4" width="4" height="3" fill="#e85b73"/>
    <rect x="3" y="5" width="1" height="1" fill="#9e1e32"/>
    <rect x="5" y="5" width="1" height="1" fill="#9e1e32"/>
  </svg>
);

const SkinAlex = () => (
  <svg viewBox="0 0 8 8" className="w-12 h-12 select-none mx-auto" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="0" width="8" height="2" fill="#be4d18"/>
    <rect x="0" y="2" width="2" height="3" fill="#be4d18"/>
    <rect x="6" y="2" width="2" height="3" fill="#be4d18"/>
    <rect x="2" y="2" width="4" height="6" fill="#ffd5b8"/>
    <rect x="0" y="5" width="8" height="3" fill="#be4d18"/>
    <rect x="2" y="4" width="1" height="1" fill="#ffffff"/>
    <rect x="2" y="4" width="1" height="1" fill="#2d8c6b"/>
    <rect x="5" y="4" width="1" height="1" fill="#ffffff"/>
    <rect x="5" y="4" width="1" height="1" fill="#2d8c6b"/>
    <rect x="3" y="6" width="2" height="1" fill="#f09090"/>
  </svg>
);

const SKINS = [
  { id: 'steve', name: 'Steve', component: SkinSteve },
  { id: 'alex', name: 'Alex', component: SkinAlex },
  { id: 'creeper', name: 'Creeper', component: SkinCreeper },
  { id: 'enderman', name: 'Enderman', component: SkinEnderman },
  { id: 'zombie', name: 'Zombie', component: SkinZombie },
  { id: 'pig', name: 'Prase', component: SkinPig },
];

const SPLASHES = [
  "U CITAVOM SVE-MIRU!",
  "KREATIVNI MOD JE UPALJEN!",
  "MNOGO TORTE I DIJAMANATA!",
  "EPIC ADVENTURA POCINJE!",
  "SPREMI SVOJ MAC OD DRVETA!",
  "DEFKO I CAKI ODOBRAVAJU!",
  "BEZ KREEPERA NA ZABAVI!",
  "LEVEL UP: SEDMA GODINA!",
  "BUDI BRZ, KOORDINATE SU TU!"
];

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [splash, setSplash] = useState(SPLASHES[0]);
  const [showAdmin, setShowAdmin] = useState(false);
  
  // Custom interactive data from queries or storage
  const [celebrantName, setCelebrantName] = useState('Rasa');
  const [celebrantAge, setCelebrantAge] = useState('7');
  const [partyDate, setPartyDate] = useState('Subota, 30.05.');
  const [partyTime, setPartyTime] = useState('12:00');
  const [partyLocation, setPartyLocation] = useState('Na otvorenom, Saposki nasip (Savski nasip)');
  const [partyAddress, setPartyAddress] = useState('Orjentir: splav "Crna Maca"');
  const [phoneContact, setPhoneContact] = useState('064/123-4567');
  const [mapsUrl, setMapsUrl] = useState('https://maps.app.goo.gl/62TmN6kVXEvzNHfV9');

  // Minecraft Star Catcher Game States
  const [gameUnlocked, setGameUnlocked] = useState(false);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'won'>('start');
  const [gameScore, setGameScore] = useState(0);
  const [stars, setStars] = useState<{ id: number; x: number; y: number; speed: number; char: string; color: string }[]>([]);
  const [playerX, setPlayerX] = useState(50); // catcher's player position (percentage)

  // Input States for RSVP
  const [guestName, setGuestName] = useState('');
  const [selectedSkin, setSelectedSkin] = useState('steve');
  const [isComing, setIsComing] = useState(true);
  const [rsvpPlayers, setRsvpPlayers] = useState<RSVPPlayer[]>([]);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);
  const [justRegisteredName, setJustRegisteredName] = useState('');

  // Floating particles
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [confettiList, setConfettiList] = useState<{ id: number; left: string; top: string; xShoot: string; yShoot: string; color: string; delay: string; duration: string }[]>([]);

  // Sound generator
  const playSound = (type: 'click' | 'levelup') => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (type === 'click') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(120, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
      } else if (type === 'levelup') {
        const now = audioCtx.currentTime;
        const playNote = (freq: number, start: number, duration: number) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.1, start);
          gain.gain.exponentialRampToValueAtTime(0.01, start + duration);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(start);
          osc.stop(start + duration);
        };
        // Ascending classic chord
        playNote(523.25, now, 0.1); // C5
        playNote(659.25, now + 0.08, 0.1); // E5
        playNote(783.99, now + 0.16, 0.1); // G5
        playNote(1046.50, now + 0.24, 0.25); // C6
      }
    } catch (e) {
      console.log('Audio error:', e);
    }
  };

  // Game physics loop and keyboard listener
  useEffect(() => {
    if (gameUnlocked || gameState !== 'playing') return;

    // keyboard control listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setPlayerX(prev => Math.max(5, prev - 10));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setPlayerX(prev => Math.min(95, prev + 10));
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const frame = setInterval(() => {
      setStars(prevStars => {
        let nextStars = prevStars.map(s => ({ ...s, y: s.y + s.speed }));

        // Collision check
        const hitIndex = nextStars.findIndex(s => {
          const withinY = s.y >= 74 && s.y <= 88;
          const withinX = Math.abs(s.x - playerX) <= 12;
          return withinY && withinX;
        });

        if (hitIndex !== -1) {
          const hitStar = nextStars[hitIndex];
          setGameScore(score => {
            const nextScore = score + 1;
            playCatchSound(nextScore);
            if (nextScore >= 7) {
              playSound('levelup');
              setGameState('won');
              setTimeout(() => {
                setGameUnlocked(true);
                localStorage.setItem('rasa_game_completed', 'true');
              }, 1200);
            }
            return nextScore;
          });
          nextStars.splice(hitIndex, 1);
        }

        // Filter offscreen
        nextStars = nextStars.filter(s => s.y < 95);

        // Spawn new star
        if (nextStars.length < 4 && Math.random() < 0.15) {
          const chars = ['⭐', '💎', '🌟', '🟫', '⛏️', '🍎'];
          const colors = ['#facc15', '#38bdf8', '#fbbf24', '#854d0e', '#9ca3af', '#ef4444'];
          const idx = Math.floor(Math.random() * chars.length);
          nextStars.push({
            id: Math.random(),
            x: 8 + Math.random() * 84,
            y: -5,
            speed: 1.6 + Math.random() * 2.8,
            char: chars[idx],
            color: colors[idx]
          });
        }

        return nextStars;
      });
    }, 45);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(frame);
    };
  }, [gameUnlocked, gameState, playerX]);

  // Catch sound synthesizer trigger
  const playCatchSound = (score: number) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      const freq = 293.66 * Math.pow(1.06, score * 2); // pleasant scale
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.18);
    } catch (e) {}
  };

  // Sync state with URL search params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('ime')) setCelebrantName(params.get('ime')!);
    if (params.get('godine')) setCelebrantAge(params.get('godine')!);
    if (params.get('datum')) setPartyDate(params.get('datum')!);
    if (params.get('vreme')) setPartyTime(params.get('vreme')!);
    if (params.get('lokacija')) setPartyLocation(params.get('lokacija')!);
    if (params.get('adresa')) setPartyAddress(params.get('adresa')!);
    if (params.get('telefon')) setPhoneContact(params.get('telefon')!);
    if (params.get('mapa')) setMapsUrl(params.get('mapa')!);

    // Check if star game was already completed
    const gameWasPlayed = localStorage.getItem('rasa_game_completed') === 'true';
    if (gameWasPlayed) {
      setGameUnlocked(true);
      setGameState('won');
    }

    // Load RSVPs from localStorage
    const saved = localStorage.getItem('rasa_rsvp_players');
    if (saved) {
      try {
        setRsvpPlayers(JSON.parse(saved));
      } catch (e) {
        setRsvpPlayers([]);
      }
    } else {
      // Default offline placeholder VIP players to make list look neat
      const defaults: RSVPPlayer[] = [
        { id: '1', name: 'Ilija (Steve)', skin: 'steve', coming: true, registeredAt: 'Pre 1h' },
        { id: '2', name: 'Kockasta_Elena', skin: 'alex', coming: true, registeredAt: 'Pre 2h' },
        { id: '3', name: 'Kreeper_Suki', skin: 'creeper', coming: true, registeredAt: 'Prijavljen' }
      ];
      setRsvpPlayers(defaults);
      localStorage.setItem('rasa_rsvp_players', JSON.stringify(defaults));
    }

    // Pick random splash
    const rand = SPLASHES[Math.floor(Math.random() * SPLASHES.length)];
    setSplash(rand);
  }, []);

  const changeSplash = () => {
    playSound('click');
    const filtered = SPLASHES.filter(s => s !== splash);
    const rand = filtered[Math.floor(Math.random() * filtered.length)];
    setSplash(rand);
  };

  // Trigger heart/level particles
  const triggerParticles = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget.getBoundingClientRect();
    const count = 6;
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Math.random(),
        x: e.clientX - btn.left + (Math.random() * 40 - 20),
        y: e.clientY - btn.top + (Math.random() * 20 - 40)
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(n => n.id === p.id)));
    }, 1200);
  };

  // RSVP Form submission
  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    playSound('levelup');
    const newPlayer: RSVPPlayer = {
      id: Math.random().toString(),
      name: guestName.trim().substring(0, 18),
      skin: selectedSkin,
      coming: isComing,
      registeredAt: 'Upravo sad'
    };

    const updated = [newPlayer, ...rsvpPlayers];
    setRsvpPlayers(updated);
    localStorage.setItem('rasa_rsvp_players', JSON.stringify(updated));

    // Generate blocky confetti particles
    const confettiColors = [
      '#ef4444', // Red wool
      '#22c55e', // Green wool
      '#3b82f6', // Blue wool
      '#38bdf8', // Light blue wool
      '#eab308', // Yellow wool
      '#a855f7', // Purple wool
      '#f97316', // Orange wool
      '#84cc16', // Lime wool
      '#facc15', // Gold wool
      '#ec4899', // Pink wool
    ];
    const newConfetti = [];
    for (let i = 0; i < 48; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 140; // Blast distance radius
      // Calculate shoot distances
      const xShoot = `${Math.cos(angle) * distance}px`;
      const yShoot = `${Math.sin(angle) * distance - 60}px`; // dynamic lift bias upwards
      newConfetti.push({
        id: Math.random(),
        left: `${20 + Math.random() * 60}%`, // scattered left origin
        top: `${25 + Math.random() * 50}%`, // scattered top origin
        xShoot,
        yShoot,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        delay: `${Math.random() * 0.35}s`,
        duration: `${1.4 + Math.random() * 1.5}s`
      });
    }
    setConfettiList(newConfetti);

    setJustRegisteredName(guestName.trim());
    setGuestName('');
    setRegisteredSuccess(true);

    // Dynamic timeout to reset popup
    setTimeout(() => {
      setRegisteredSuccess(false);
    }, 5500);
  };

  // Remove player (reset) - PIN-protected to prevent other users from deleting entries
  const removePlayer = (id: string) => {
    playSound('click');
    const pin = prompt("Unesite roditeljski PIN kod za brisanje igraca (rodjendanski datum PIN je 3005):");
    if (pin !== "3005") {
      alert("❌ Pogresan PIN! Brisanje igraca je onemoguceno.");
      return;
    }
    const updated = rsvpPlayers.filter(p => p.id !== id);
    setRsvpPlayers(updated);
    localStorage.setItem('rasa_rsvp_players', JSON.stringify(updated));
    setCopyStatus("Igrac je uspesno obrisan!");
    setTimeout(() => setCopyStatus(null), 2500);
  };

  // Create customized link for parents to share via Viber
  const copyShareLink = () => {
    playSound('click');
    const params = new URLSearchParams();
    params.set('ime', celebrantName);
    params.set('godine', celebrantAge);
    params.set('datum', partyDate);
    params.set('vreme', partyTime);
    params.set('lokacija', partyLocation);
    params.set('adresa', partyAddress);
    params.set('telefon', phoneContact);
    params.set('mapa', mapsUrl);

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopyStatus('Uspesno kopiran link za roditelje!');
      setTimeout(() => setCopyStatus(null), 3500);
    }).catch(() => {
      setCopyStatus('Kopirajte rucno: ' + shareUrl);
    });
  };

  const copyViberMessage = () => {
    playSound('click');
    const params = new URLSearchParams();
    params.set('ime', celebrantName);
    params.set('godine', celebrantAge);
    params.set('datum', partyDate);
    params.set('vreme', partyTime);
    params.set('lokacija', partyLocation);
    params.set('adresa', partyAddress);
    params.set('telefon', phoneContact);
    params.set('mapa', mapsUrl);

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    const textMsg = `👾 KOZMICNA POZIVNICA 👾\nPozivamo te na ${celebrantName}ov ${celebrantAge}. rodjendan u Minecraft stilu!\n\n📅 Datum: ${partyDate}\n⏰ Vreme: ${partyTime}h\n📍 Mesto: ${partyLocation}\n🗺️ Lokacija: ${partyAddress}\n\nMolimo te da potvrdis dolazak (izaberi svoj skin!) klikom na link ispod:\n${shareUrl}`;

    navigator.clipboard.writeText(textMsg).then(() => {
      setCopyStatus('Kopirana cela Viber poruka sa linkom!');
      setTimeout(() => setCopyStatus(null), 3500);
    }).catch(() => {
      setCopyStatus('Greska pri kopiranju');
    });
  };

  // Reset all invitations back to default with Savski nasip (Saposki nasip) outdoor details
  const resetToFactoryDefaults = () => {
    playSound('click');
    setCelebrantName('Rasa');
    setCelebrantAge('7');
    setPartyDate('Subota, 30.05.');
    setPartyTime('12:00');
    setPartyLocation('Na otvorenom, Saposki nasip (Savski nasip)');
    setPartyAddress('Orjentir: splav "Crna Maca"');
    setPhoneContact('064/123-4567');
    setMapsUrl('https://maps.app.goo.gl/62TmN6kVXEvzNHfV9');
  };

  // Export list of RSVP players to a text file for GitHub storage
  const downloadTxtList = () => {
    playSound('click');
    const header = `=== RASIN 7. RODJENDAN - POTVRDJENI RSVP IGRACI ===\nDatum: ${partyDate}\nVreme: ${partyTime}h\nMesto: ${partyLocation}\n🗺️ Lokacija/Adresa: ${partyAddress}\n\n`;
    
    const playersList = rsvpPlayers.map((p, idx) => {
      const isComingStr = p.coming ? 'DOLAZI (ONLINE)' : 'NE DOLAZI (OFFLINE)';
      return `${idx + 1}. Ime: ${p.name.padEnd(20)} | Skin: ${p.skin.toUpperCase().padEnd(8)} | Status: ${isComingStr} | Registrovan u: ${p.registeredAt}`;
    }).join('\n');

    const totalStats = `\n\n=== STATISTIKA ===\nUkupno registrovanih igraca: ${rsvpPlayers.length}\nDolazi na rodjendan: ${rsvpPlayers.filter(p => p.coming).length} igraca`;

    const blob = new Blob([header + playersList + totalStats], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rasa_7_rodjendan_RSVP_lista.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setCopyStatus("Preuzet TXT fajl za GitHub!");
    setTimeout(() => setCopyStatus(null), 3000);
  };

  return (
    <div className="min-h-screen bg-minecraft-dirt p-3 sm:p-6 md:p-8 flex flex-col justify-start items-center">
      
      {/* HUD Control Bar */}
      <div id="hud-bar" className="w-full max-w-2xl bg-neutral-900 border-4 border-neutral-700 p-2 mb-6 flex justify-between items-center select-none rounded shadow-lg text-xs sm:text-sm">
        <div className="flex items-center space-x-2 text-green-400 font-mono">
          <span className="animate-pulse">●</span>
          <span className="font-press-start text-[10px]">MINECRAFT INVITATION v7.0</span>
        </div>
        <div className="flex items-center space-x-2">
          {/* Audio Toggle */}
          <button 
            id="toggle-audio-btn"
            onClick={() => { setSoundEnabled(!soundEnabled); playSound('click'); }} 
            className="p-1 sm:p-2 hover:bg-neutral-800 text-neutral-300 rounded transition active:scale-95"
            title="Zvuk"
          >
            {soundEnabled ? <Volume2 size={18} className="text-yellow-400" /> : <VolumeX size={18} className="text-neutral-500" />}
          </button>
          
          {/* Settings Customizer button */}
          <button 
            id="open-settings-btn"
            onClick={() => { 
              playSound('click'); 
              if (showAdmin) {
                setShowAdmin(false);
              } else {
                const pin = prompt("Unesite roditeljski PIN za editovanje i pregled RSVP liste (PIN je 3005):");
                if (pin === "3005") {
                  setShowAdmin(true);
                  setCopyStatus("Pristup odobren! Admin panel i lista su otključani.");
                  setTimeout(() => setCopyStatus(null), 3500);
                } else if (pin !== null) {
                  alert("❌ Pogrešan PIN kôd! Brisanje i preuzimanje liste je zaključano.");
                }
              }
            }} 
            className="p-1 sm:p-2 hover:bg-neutral-800 text-yellow-400 rounded flex items-center space-x-1 border border-yellow-400 border-opacity-30 active:scale-95 transition"
          >
            <Settings size={18} className="animate-spin-slow" />
            <span className="hidden sm:inline font-bold">UREDITE POZIVNICU</span>
          </button>
        </div>
      </div>

      {/* Main Minecraft Page Scroll or Catcher Game Block */}
      {!gameUnlocked ? (
        <div id="star-catcher-game-card" className="w-full max-w-2xl bg-[#4e4e4e] p-4 sm:p-7 border-4 border-black mc-border-dark relative rounded shadow-2xl overflow-hidden mb-8 text-neutral-100 animate-fade-in">
          {/* Gold Block top border */}
          <div className="absolute top-0 left-0 right-0 h-4 bg-[#fbbf24] border-b-4 border-[#d97706]" />
          
          <div className="text-center pt-5 pb-3">
            <h2 className="font-press-start text-lg sm:text-2xl text-yellow-300 font-bold mb-1 tracking-wider" style={{ textShadow: '2px 2px 0px #000' }}>
              ŠAHOVSKI VITEZ KO-OP!
            </h2>
            <div className="font-press-start text-[9px] sm:text-xs text-red-400 font-extrabold mb-4 uppercase">
              LEVEL 7: SAKUPI 7 ZVEZDICA ZA POZIVNICU ⭐
            </div>
            
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed font-sans mb-4">
              <strong>Raša slavi 7. rođendan!</strong> 🎂<br />
              Sakupi <strong>7 zlatnih zvezda ili dijamanata</strong> koji padaju sa neba da otključaš koordinate tajnog rođendanskog servera!
            </p>
          </div>

          {gameState === 'start' && (
            <div className="bg-[#1e1e1e] border-4 border-neutral-700 p-6 rounded text-center my-4 mc-border-dark">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-[#292929] border-2 border-yellow-500 rounded animate-bounce">
                <Trophy size={36} className="text-yellow-400" />
              </div>
              <p className="font-press-start text-[9px] sm:text-xs text-yellow-500 mb-5">POKRENI MISIJU ZA OTKLJUČAVANJE</p>
              
              <button
                onClick={() => { playSound('click'); setGameState('playing'); setGameScore(0); setStars([]); }}
                className="mc-button font-press-start text-xs sm:text-sm py-4 w-full rounded cursor-pointer text-white font-bold"
              >
                🎮 ZAPOČNI IGRU!
              </button>

              <button
                onClick={() => { playSound('click'); setGameUnlocked(true); localStorage.setItem('rasa_game_completed', 'true'); }}
                className="mt-4 text-[10px] font-press-start text-neutral-400 hover:text-white underline cursor-pointer inline-block"
              >
                Preskoči igru i prikaži pozivnicu 🔓
              </button>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="flex flex-col items-center">
              {/* Score HUD indicator */}
              <div className="w-full flex justify-between items-center bg-[#141414] border-2 border-neutral-700 px-3 py-1.5 mb-2 font-mono text-xs sm:text-sm rounded">
                <span className="text-[#38bdf8] font-press-start text-[8px] sm:text-[10px]">SVE-MIR RESURS: {gameScore} / 7</span>
                <span className="text-yellow-400 font-press-start text-[8px] sm:text-[10px]">CILJ: LEVEL 7! ⭐</span>
              </div>

              {/* Game Stage Panel Canvas */}
              <div className="relative w-full h-[280px] sm:h-[320px] bg-[#1a1510] border-4 border-[#3a2f24] rounded-lg overflow-hidden select-none cursor-crosshair">
                
                {/* Visual background cloud blocks decoration */}
                <div className="absolute top-4 left-6 w-12 h-4 bg-white opacity-10 rounded-sm" />
                <div className="absolute top-10 right-10 w-16 h-6 bg-white opacity-10 rounded-sm" />
                <div className="absolute bottom-16 left-12 w-8 h-4 bg-white opacity-5 rounded-sm" />

                {/* Score overlay banner */}
                <div className="absolute inset-0 border border-black border-opacity-30 pointer-events-none" />

                {/* Falling Star elements */}
                {stars.map((star) => (
                  <button
                    key={star.id}
                    onClick={() => {
                      // Tap collect directly
                      setGameScore(score => {
                        const nextScore = score + 1;
                        playCatchSound(nextScore);
                        if (nextScore >= 7) {
                          playSound('levelup');
                          setGameState('won');
                          setTimeout(() => {
                            setGameUnlocked(true);
                            localStorage.setItem('rasa_game_completed', 'true');
                          }, 1200);
                        }
                        return nextScore;
                      });
                      // Filter out
                      setStars(prev => prev.filter(s => s.id !== star.id));
                    }}
                    className="absolute cursor-pointer p-2 text-2xl animate-pulse focus:outline-none transition active:scale-125 select-none hover:brightness-125 hover:scale-110 active:opacity-70"
                    style={{
                      left: `${star.x}%`,
                      top: `${star.y}%`,
                      transform: `translate(-50%, -50%)`,
                      color: star.color,
                      textShadow: '0 0 10px rgba(250, 204, 21, 0.5)'
                    }}
                    title="Tapni me!"
                  >
                    <span className="block">{star.char}</span>
                  </button>
                ))}

                {/* Catcher avatar at bottom */}
                <div 
                  className="absolute bottom-3 transition-all duration-100 flex flex-col items-center"
                  style={{ left: `${playerX}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="bg-white text-black text-[7px] font-press-start px-1.5 py-0.5 rounded border border-black mb-1 whitespace-nowrap animate-bounce">
                    TAPNI ZVEZDE ILI SE POMERAJ!
                  </div>
                  {/* Steve head */}
                  <div className="w-10 h-10 bg-neutral-800 border-2 border-white rounded overflow-hidden shadow-md">
                    <svg viewBox="0 0 8 8" className="w-full h-full select-none" style={{ imageRendering: 'pixelated' }}>
                      <rect x="0" y="0" width="8" height="3" fill="#2c160a"/>
                      <rect x="0" y="3" width="8" height="5" fill="#fbc393"/>
                      <rect x="1" y="4" width="2" height="1" fill="#ffffff"/>
                      <rect x="1" y="4" width="1" height="1" fill="#5c82ff"/>
                      <rect x="5" y="4" width="2" height="1" fill="#ffffff"/>
                      <rect x="6" y="4" width="1" height="1" fill="#5c82ff"/>
                      <rect x="2" y="6" width="4" height="1" fill="#503020"/>
                    </svg>
                  </div>
                </div>

              </div>

              {/* Instructions and Controls */}
              <div className="w-full mt-3 text-center">
                <p className="text-[10px] font-mono text-neutral-400 mb-3 select-none">
                  📱 NA TELEFONU: Tapni direktno na padajući dragulj!<br />
                  💻 NA KOMP-U: Pomeraj se strelicama ili tastaturom <kbd className="bg-neutral-800 px-1 py-0.5 rounded text-white font-mono shrink-0 font-bold">A / D</kbd>.
                </p>

                {/* Button controls helper for touch screens */}
                <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto mb-2">
                  <button 
                    onClick={() => setPlayerX(prev => Math.max(5, prev - 12))}
                    className="mc-button font-press-start py-4 text-xs select-none active:scale-95 text-white"
                  >
                    ◀ IDI LEVO
                  </button>
                  <button 
                    onClick={() => setPlayerX(prev => Math.min(95, prev + 12))}
                    className="mc-button font-press-start py-4 text-xs select-none active:scale-95 text-white"
                  >
                    DESNO ▶
                  </button>
                </div>

                <button
                  onClick={() => { playSound('click'); setGameUnlocked(true); localStorage.setItem('rasa_game_completed', 'true'); }}
                  className="text-[9px] font-press-start text-neutral-400 hover:text-white underline cursor-pointer hover:scale-105 transition mt-2 inline-block"
                >
                  Preskoči igru i otkljucaj pozivnicu 🔓
                </button>
              </div>

            </div>
          )}

          {gameState === 'won' && (
            <div className="bg-[#1c3a16] border-4 border-[#3c8527] p-8 rounded text-center my-4 mc-border-dark animate-bounce-short">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-yellow-500 border-4 border-white rounded-full animate-spin-slow shadow-lg">
                <Trophy size={32} className="text-white animate-pulse" />
              </div>
              <h3 className="font-press-start text-md text-yellow-300 mb-2">★ LEVEL 7 UP ★</h3>
              <p className="font-press-start text-xs text-white mb-4">MISIJA USPEŠNO ZAVRŠENA!</p>
              
              <p className="text-xs sm:text-sm text-green-200 font-sans max-w-sm mx-auto mb-4">
                Pronašao si 7 zlatnih zvezda! Rođendanski server i mapa proslave na otvorenom su otključani!
              </p>

              <button
                onClick={() => { playSound('levelup'); setGameUnlocked(true); }}
                className="mc-button font-press-start text-xs sm:text-sm py-4 w-full rounded cursor-pointer text-white font-bold animate-pulse"
              >
                🔓 OTVORI POZIVNICU SADA!
              </button>
            </div>
          )}

          <div className="text-center mt-6 border-t border-neutral-700 pt-4 font-mono text-xs text-neutral-400">
            Rasin 7. rođendan - Minecraft Mini-Igra
          </div>
        </div>
      ) : (
        <main id="main-invite-card" className="w-full max-w-2xl bg-[#4e4e4e] p-4 sm:p-7 border-4 border-black mc-border-dark relative rounded shadow-2xl overflow-hidden mb-8">
          
          {/* Grass Block top border */}
          <div className="absolute top-0 left-0 right-0 h-4 bg-[#4fa432] border-b-4 border-[#316a1c]" />

        {/* Title area */}
        <header className="text-center pt-5 pb-6 relative select-none">
          <div className="inline-block relative">
            <h1 className="font-press-start text-3xl sm:text-5xl tracking-wider text-yellow-300 font-bold mb-1" style={{ textShadow: '4px 4px 0px #313100' }}>
              {celebrantName.toUpperCase()}
            </h1>
            <div className="font-press-start text-lg sm:text-2xl text-red-500 font-extrabold tracking-wide" style={{ textShadow: '2px 2px 0px #380808' }}>
              {celebrantAge}. RODJENDAN!
            </div>

            {/* Floating Splash Text */}
            <div 
              id="splash-banner"
              onClick={changeSplash}
              className="absolute -bottom-3 -right-6 sm:-right-12 cursor-pointer bg-transparent hover:scale-105 active:scale-95 transition duration-100"
            >
              <div className="splash-text inline-block bg-yellow-400 text-black border-2 border-black font-press-start text-[8px] sm:text-[11px] font-bold px-2 py-1 rotate-[-15deg] whitespace-nowrap shadow-md hover:bg-yellow-300">
                {splash} ★
              </div>
            </div>
          </div>
        </header>

        {/* Outer body wrapper with stone look */}
        <div className="bg-[#2c2c2c] p-3 sm:p-5 mc-border-light text-neutral-100 rounded">
          
          {/* EPISKI BANER SA SLIKOM */}
          <section id="banner-image-section" className="text-center mb-6">
            <h2 className="font-press-start text-[11px] sm:text-xs text-yellow-300 mb-3 tracking-tight">
              🎮 SKINI DEFKA I CAKI AKTIVIRANI!
            </h2>
            
            {/* Minecraft Item Frame */}
            <div className="inline-block bg-[#1a1510] border-4 border-[#8f563b] p-3 rounded-lg shadow-inner max-w-xs md:max-w-md w-full relative group">
              {/* Corner Brackets */}
              <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-yellow-400" />
              <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-yellow-400" />
              <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-yellow-400" />
              <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-yellow-400" />

              {/* Duks Image */}
              <img 
                id="defko-caki-duks"
                src="https://www.gamecentar.rs/media/catalog/product/cache/fd56078e9d935ae1094b0948aee087e5/5/9/59350-duks-defko-i-caki-cena-prodaja-2_1.webp" 
                alt="Defko i Caki Duks" 
                className="w-full h-auto object-contain max-h-56 sm:max-h-64 mx-auto rounded transition duration-200 group-hover:scale-105"
                style={{ imageRendering: 'auto' }}
              />
              
              <div className="text-[10px] sm:text-xs font-press-start text-[#5ca83b] mt-2 select-none">
                BUDI DEO NASEG KRU-A!
              </div>
            </div>
            
            <p className="mt-3 text-sm sm:text-base text-[#e3ded4] font-medium leading-relaxed max-w-md mx-auto">
              Preziveo sam jos jednu godinu! Pridruzi se nasem timu na najuzbudljivijoj avanturi - proslavi mog <span className="text-yellow-300 font-bold">{celebrantAge}. rodjendana!</span>
            </p>
          </section>

          {/* QUEST DETAILS (Vreme, Mesto, Mapa) */}
          <section id="quest-details" className="border-t-4 border-dashed border-[#555] pt-5 pb-2">
            <h3 className="font-press-start text-xs sm:text-sm text-yellow-400 mb-4 flex items-center justify-center space-x-2 select-none">
              <Swords className="w-5 h-5 text-red-500" />
              <span>ZADATAK: DETALJI MISIJE</span>
            </h3>

            {/* Grid details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 font-sans text-neutral-200">
              
              {/* Date Box */}
              <div className="bg-[#1e1e1e] border-2 border-[#5c5c5c] p-4 rounded flex items-start space-x-3 shadow shadow-black">
                <Calendar className="text-[#5ca83b] flex-shrink-0 mt-1" size={22} />
                <div>
                  <h4 className="font-press-start text-[10px] text-green-400 mb-1">DATUM AVANTURE:</h4>
                  <p className="font-bold text-sm sm:text-base text-white">{partyDate}</p>
                </div>
              </div>

              {/* Time Box */}
              <div className="bg-[#1e1e1e] border-2 border-[#5c5c5c] p-4 rounded flex items-start space-x-3 shadow shadow-black">
                <Clock className="text-[#e2933c] flex-shrink-0 mt-1" size={22} />
                <div>
                  <h4 className="font-press-start text-[10px] text-yellow-400 mb-1">VREME POCETKA:</h4>
                  <p className="font-bold text-sm sm:text-base text-white">{partyTime} h</p>
                </div>
              </div>

              {/* Location Box (takes whole row or beautifully formatted) */}
              <div className="bg-[#1e1e1e] border-2 border-[#5c5c5c] p-4 rounded sm:col-span-2 flex items-start space-x-3 shadow shadow-black">
                <MapPin className="text-red-500 flex-shrink-0 mt-1" size={22} />
                <div className="w-full">
                  <h4 className="font-press-start text-[10px] text-red-400 mb-1">SPAWN KOORDINATE:</h4>
                  <p className="font-bold text-white text-sm sm:text-base">{partyLocation}</p>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">{partyAddress}</p>
                </div>
              </div>

              {/* Phone Contact */}
              {phoneContact && (
                <div className="bg-[#1e1e1e] border-2 border-[#5c5c5c] p-4 rounded sm:col-span-2 flex items-start space-x-3 shadow shadow-black">
                  <Phone className="text-cyan-400 flex-shrink-0 mt-1" size={22} />
                  <div>
                    <h4 className="font-press-start text-[10px] text-cyan-400 mb-1">POTVRDA TELEFONOM (Viber/Poziv):</h4>
                    <p className="font-bold text-sm sm:text-base text-white">{phoneContact}</p>
                  </div>
                </div>
              )}

            </div>

            {/* Google Maps Button Action - Custom Styled Beveled Button */}
            <div className="text-center mt-5 mb-4">
              <a 
                id="google-maps-link"
                href={mapsUrl}
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={(e) => {
                  playSound('click');
                  triggerParticles(e);
                }}
                className="inline-block relative w-full sm:w-auto"
              >
                <button className="mc-button-green font-press-start text-xs sm:text-sm py-3 px-6 rounded cursor-pointer transition active:scale-95 flex items-center justify-center space-x-3 w-full sm:w-auto">
                  <span>🗺️</span>
                  <span>OTVORI GOOGLE MAPU (KOORDINATE)</span>
                </button>
                {/* Visual particles on click inside react */}
                {particles.map(p => (
                  <span 
                    key={p.id} 
                    className="heart-particle absolute text-yellow-300 font-extrabold text-sm pointer-events-none select-none font-press-start" 
                    style={{ left: p.x, top: p.y }}
                  >
                    ✦
                  </span>
                ))}
              </a>
            </div>

          </section>

          {/* INTERACTIVE RSVP SECTION */}
          <section id="rsvp-section" className="border-t-4 border-dashed border-[#555] pt-6 mt-4">
            <h3 className="font-press-start text-xs sm:text-sm text-emerald-400 mb-3 text-center flex items-center justify-center space-x-2 select-none">
              <Gamepad2 className="w-5 h-5" />
              <span>REGISTRACIJA IGRACA & SKIN SELEKTOR</span>
            </h3>

            {registeredSuccess ? (
              <div className="bg-[#1c3a16] border-4 border-[#3c8527] p-5 my-4 rounded text-center animate-fade-in relative overflow-hidden min-h-[140px]">
                {/* Pixelated Confetti Block Particles */}
                {confettiList.map((particle) => (
                  <div
                    key={particle.id}
                    className="pixel-confetti"
                    style={{
                      left: particle.left,
                      top: particle.top,
                      backgroundColor: particle.color,
                      '--x-shoot': particle.xShoot,
                      '--y-shoot': particle.yShoot,
                      '--fall-delay': particle.delay,
                      '--fall-duration': particle.duration,
                    } as React.CSSProperties}
                  />
                ))}
                
                <div className="font-press-start text-sm text-yellow-300 mb-2 relative z-10">USPESNO CO-OP PRIJAVLJIVANJE!</div>
                <p className="text-xs sm:text-sm text-neutral-100 relative z-10">
                  <span className="font-bold text-green-300">{justRegisteredName}</span> je uspesno dodat kao zvanicni igrac na Rasinom rodjendanu! Vidimo se na mapi! 🎮
                </p>
                <button 
                  onClick={() => { playSound('click'); setRegisteredSuccess(false); }}
                  className="mt-3 text-[10px] font-press-start underline text-neutral-300 hover:text-white relative z-10 block mx-auto cursor-pointer"
                >
                  Dodaj jos jednog gosta
                </button>
              </div>
            ) : null}

            <form onSubmit={handleRSVP} className="bg-[#1e1e1e] p-3 sm:p-5 border-2 border-neutral-600 rounded">
              
              {/* Gamertag Input */}
              <div className="mb-4">
                <label className="block font-press-start text-[10px] text-neutral-300 mb-2">
                  1. UNESI SVOJE IME (GAMERTAG):
                </label>
                <input 
                  type="text" 
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="npr. Marko, Stefan, Jovan..."
                  maxLength={18}
                  className="w-full bg-[#14110e] border-4 border-neutral-700 p-3 text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-[#4fa432] rounded text-sm sm:text-base mc-border-dark"
                  required
                />
              </div>

              {/* Custom Skin Grids Picker */}
              <div className="mb-4">
                <label className="block font-press-start text-[10px] text-neutral-300 mb-2">
                  2. ODABERI SVOJ MINECRAFT SKIN AVATAR:
                </label>
                
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {SKINS.map((skin) => {
                    const Component = skin.component;
                    const isSelected = selectedSkin === skin.id;
                    return (
                      <button
                        key={skin.id}
                        type="button"
                        onClick={() => { playSound('click'); setSelectedSkin(skin.id); }}
                        className={`p-2 rounded border-4 flex flex-col items-center justify-between transition cursor-pointer select-none active:scale-95 ${
                          isSelected 
                            ? 'bg-[#3c8527] border-white text-yellow-300' 
                            : 'bg-[#2a2a2a] border-neutral-800 hover:bg-[#333] hover:border-neutral-500 text-neutral-400'
                        }`}
                      >
                        <Component />
                        <span className="font-press-start text-[8px] mt-1 text-center truncate w-full">
                          {skin.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RSVP status buttons selection */}
              <div className="mb-5">
                <label className="block font-press-start text-[10px] text-neutral-300 mb-2">
                  3. STATUS DOLASKA:
                </label>
                <div className="grid grid-cols-2 gap-3 font-press-start text-[10px]">
                  
                  <button
                    type="button"
                    onClick={() => { playSound('click'); setIsComing(true); }}
                    className={`py-3 px-2 rounded cursor-pointer border-4 text-center transition ${
                      isComing 
                        ? 'bg-[#2d651c] text-white border-green-400' 
                        : 'bg-neutral-800 text-neutral-500 border-neutral-900 hover:text-neutral-300'
                    }`}
                  >
                    🟩 PRIHVATI SVET (DOLAZIM!)
                  </button>

                  <button
                    type="button"
                    onClick={() => { playSound('click'); setIsComing(false); }}
                    className={`py-3 px-2 rounded cursor-pointer border-4 text-center transition ${
                      !isComing 
                        ? 'bg-red-900 text-white border-red-500' 
                        : 'bg-neutral-800 text-neutral-500 border-neutral-900 hover:text-neutral-300'
                    }`}
                  >
                    🟥 NAZALOST NE MOGU
                  </button>

                </div>
              </div>

              {/* Submit Registration Button */}
              <button 
                type="submit"
                className="mc-button font-press-start text-xs sm:text-sm py-4 w-full rounded cursor-pointer text-white font-bold tracking-wider"
              >
                💾 POTVRDI I PRIJAVI SE NA SERVER
              </button>

            </form>

            {/* RSVP Multiplayer List styled as a Tab multiplayer server status screen - Restricted strictly to Admin (Vladimir) to protect privacy */}
            {showAdmin && (
              <div className="mt-6 bg-[#161616] p-4 border-2 border-neutral-700 rounded select-none">
                <div className="flex justify-between items-center border-b border-neutral-800 pb-2 mb-3">
                  <span className="font-press-start text-[9px] sm:text-[10px] text-yellow-400 flex items-center space-x-2">
                    <Users size={14} className="inline mr-1 text-yellow-400" />
                    <span>REGISTROVANI IGRACI ({rsvpPlayers.filter(p => p.coming).length} ONLINE)</span>
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={downloadTxtList}
                      className="flex items-center space-x-1.5 py-0.5 px-2 bg-[#252525] border border-neutral-700 text-[8px] font-mono text-cyan-400 hover:text-white rounded cursor-pointer hover:bg-neutral-800 transition select-none inline-block font-extrabold"
                      title="Preuzmi txt fajl sa podacima za GitHub"
                    >
                      <Download size={10} className="text-cyan-400" />
                      <span>GITHUB TXT</span>
                    </button>
                    <span className="font-press-start text-[8px] text-[#5ca83b] hidden sm:inline">PING: 32ms</span>
                  </div>
                </div>

                {rsvpPlayers.length === 0 ? (
                  <p className="text-center font-press-start text-[8px] sm:text-[10px] text-neutral-500 py-4">
                    Server je trenutno prazan. Budi prvi koji ce potvrditi dolazak!
                  </p>
                ) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {rsvpPlayers.map((player) => {
                      const skinData = SKINS.find(s => s.id === player.skin);
                      const SkinComponent = skinData ? skinData.component : SkinSteve;
                      
                      return (
                        <div 
                          key={player.id} 
                          className={`flex items-center justify-between p-2 rounded transition border border-transparent hover:border-neutral-800 ${
                            player.coming ? 'bg-neutral-900' : 'bg-[#291717] opacity-80'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded shrink-0 overflow-hidden bg-neutral-800 flex items-center justify-center">
                              {/* Small rendering of skin face */}
                              <div className="w-6 h-6">
                                <SkinComponent />
                              </div>
                            </div>
                            <div>
                              <span className="font-bold text-xs sm:text-sm text-neutral-200 block break-words max-w-[150px] sm:max-w-[220px]">
                                {player.name}
                              </span>
                              <span className="text-[9px] text-[#5ca83b] block uppercase">
                                {player.coming ? '🛡️ Dolazi na rodjendan' : '❌ Ne dolazi'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-[9px] text-neutral-500 text-right font-mono italic">
                              {player.registeredAt}
                            </span>
                            
                            {/* Trash button to manage names local storage - restricted to Admin mode only */}
                            {showAdmin && (
                              <button 
                                onClick={() => removePlayer(player.id)}
                                className="p-1 text-neutral-600 hover:text-red-500 rounded bg-transparent hover:bg-neutral-800 transition active:scale-95"
                                title="Resetuj igraca"
                              >
                                <X size={12} />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {rsvpPlayers.length > 0 && showAdmin && (
                  <div className="text-right mt-3">
                    <button 
                      onClick={() => {
                        const pin = prompt("Unesite roditeljski PIN za brisanje cele liste (PIN je 3005):");
                        if (pin !== "3005") {
                          alert("❌ Pogresan PIN! Brisanje je onemoguceno.");
                          return;
                        }
                        playSound('click');
                        localStorage.removeItem('rasa_rsvp_players');
                        setRsvpPlayers([]);
                        setCopyStatus("Lista je uspesno obrisana!");
                        setTimeout(() => setCopyStatus(null), 2500);
                      }}
                      className="text-[8px] font-press-start text-red-500 hover:underline hover:text-red-400 cursor-pointer"
                    >
                      [ RESETUJ RSVP LISTU ]
                    </button>
                  </div>
                )}

              </div>
            )}

          </section>

          {/* CHUNKY DECORATIVE FOOTER */}
          <footer className="text-center mt-8 border-t-2 border-dashed border-[#555] pt-4 text-xs text-neutral-400 font-mono select-none">
            <p>Rasin 7. rodjendan - Minecraft Party Invitation</p>
            <p className="text-[10px] text-yellow-600 mt-1">Sajtic se moze hostovati na GitHub besplatno!</p>
          </footer>

        </div>

      </main>
      )}

      {/* ADMIN CONTROL DRAWER - For parents to customize before duplicating/sharing on Viber */}
      {showAdmin ? (
        <div id="admin-editor-panel" className="w-full max-w-2xl bg-neutral-900 border-4 border-[#3c8527] p-4 sm:p-6 mb-8 text-neutral-200 font-sans rounded shadow-2xl relative">
          
          <button 
            onClick={() => { playSound('click'); setShowAdmin(false); }}
            className="absolute top-3 right-3 text-neutral-400 hover:text-white bg-neutral-800 p-1.5 rounded"
          >
            <X size={20} />
          </button>

          <h3 className="font-press-start text-xs sm:text-sm text-yellow-400 mb-4 flex items-center space-x-2 border-b-2 border-neutral-700 pb-2">
            <Settings className="w-5 h-5 animate-spin-slow text-[#5ca83b]" />
            <span>KONTROLNA KOCKA: PRILAGODI POZIVNICU</span>
          </h3>

          <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
            Unesite stvarne informacije o rodjendanu vaseg deteta ispod. Kada zavrsite, kliknite <span className="text-yellow-300 font-bold">"Generisi Viber tekst sa linkom"</span> ili <span className="text-yellow-300 font-bold">"Kopiraj link za Viber"</span>. Mozete poslati taj link drugim roditeljima kako bi oni videli tacno vase podatke i potvrdili dolazak!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            
            {/* Celebrant Slavljenik Name */}
            <div>
              <label className="block text-neutral-300 mb-1 font-bold">Ime slavljenika:</label>
              <input 
                type="text" 
                value={celebrantName}
                onChange={(e) => setCelebrantName(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono"
              />
            </div>

            {/* Celebrant Age */}
            <div>
              <label className="block text-neutral-300 mb-1 font-bold">Koji rodjendan (Godine):</label>
              <input 
                type="text" 
                value={celebrantAge}
                onChange={(e) => setCelebrantAge(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono"
              />
            </div>

            {/* Party Date */}
            <div>
              <label className="block text-neutral-300 mb-1 font-bold">Datum proslave:</label>
              <input 
                type="text" 
                value={partyDate}
                onChange={(e) => setPartyDate(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono animate-pulse-subtle"
              />
            </div>

            {/* Party Time */}
            <div>
              <label className="block text-neutral-300 mb-1 font-bold">Vreme proslave (npr. u 17:00h):</label>
              <input 
                type="text" 
                value={partyTime}
                onChange={(e) => setPartyTime(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono"
              />
            </div>

            {/* Playroom Name */}
            <div className="sm:col-span-2">
              <label className="block text-neutral-300 mb-1 font-bold">Zgrada / Igraonica (Naziv):</label>
              <input 
                type="text" 
                value={partyLocation}
                onChange={(e) => setPartyLocation(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono"
              />
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <label className="block text-neutral-300 mb-1 font-bold">Adresa (ulica i grad):</label>
              <input 
                type="text" 
                value={partyAddress}
                onChange={(e) => setPartyAddress(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono"
              />
            </div>

            {/* Phone contact */}
            <div>
              <label className="block text-neutral-300 mb-1 font-bold">Telefon za potvrdu RSVP:</label>
              <input 
                type="text" 
                value={phoneContact}
                onChange={(e) => setPhoneContact(e.target.value)}
                placeholder="Unesite vas telefon..."
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white font-mono"
              />
            </div>

            {/* Google maps link */}
            <div>
              <label className="block text-neutral-300 mb-1 font-bold">Adresa Google Maps linka:</label>
              <input 
                type="text" 
                value={mapsUrl}
                onChange={(e) => setMapsUrl(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-neutral-700 p-2 rounded text-white text-xs font-mono"
              />
            </div>

          </div>

          {/* Copy and share buttons action line */}
          <div className="mt-6 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 text-center">
            
            {/* Save local settings to localStorage */}
            <button 
              onClick={() => {
                playSound('levelup');
                localStorage.setItem('mc_name', celebrantName);
                localStorage.setItem('mc_age', celebrantAge);
                localStorage.setItem('mc_date', partyDate);
                localStorage.setItem('mc_time', partyTime);
                localStorage.setItem('mc_loc', partyLocation);
                localStorage.setItem('mc_adresa', partyAddress);
                localStorage.setItem('mc_phone', phoneContact);
                localStorage.setItem('mc_mapa', mapsUrl);
                setCopyStatus('Promene su sacuvane lokalno na vasem uredjaju!');
                setTimeout(() => setCopyStatus(null), 3000);
              }}
              className="py-2.5 px-4 bg-green-700 hover:bg-green-600 text-white rounded font-bold cursor-pointer transition active:scale-95"
            >
              💾 SACUVAJ NA MOBILNOM
            </button>

            {/* Copy link to clipboard */}
            <button 
              onClick={copyShareLink}
              className="py-2.5 px-4 bg-yellow-600 hover:bg-yellow-500 text-black rounded font-bold cursor-pointer transition flex items-center justify-center space-x-2 active:scale-95"
            >
              <Share2 size={16} />
              <span>KOPIRAJ LINK ZA VIBER</span>
            </button>

            {/* Copy full message text */}
            <button 
              onClick={copyViberMessage}
              className="py-2.5 px-4 bg-neutral-700 hover:bg-neutral-600 text-white rounded font-bold cursor-pointer transition flex items-center justify-center space-x-2 active:scale-95"
              title="Kopiraj formulu poruke"
            >
              <Copy size={16} />
              <span>KOPIRAJ CELU PORUKU ZA SLANJE</span>
            </button>

          </div>

          {/* Secondary parent actions like GitHub storage file export */}
          <div className="mt-5 pt-4 border-t border-dashed border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 space-y-3 sm:space-y-0">
            <div className="flex flex-col space-y-1 text-left max-w-sm">
              <span className="flex items-center space-x-1.5 font-bold text-neutral-300">
                <Lock size={14} className="text-yellow-500 font-bold" />
                <span>Roditeljski PIN kôd: <strong>3005</strong></span>
              </span>
              <span className="text-[10px] text-neutral-500 leading-normal">
                Gosti ne mogu videti spisak niti preuzeti listu. Samo Vi, sa PIN kodom 3005, imate pristup preuzimanju TXT fajla koji potom možete prevući direktno na Vaš GitHub repozitorijum.
              </span>
            </div>
            <button
              onClick={downloadTxtList}
              className="py-1.5 px-3 bg-cyan-900 border border-cyan-500 hover:bg-cyan-800 text-white rounded font-mono font-bold cursor-pointer transition flex items-center space-x-2 active:scale-95 text-[11px] shrink-0"
              title="Preuzmite listu u TXT formatu koju možete da sačuvate na Vašem privatnom ili javnom GitHub nalogu"
            >
              <Download size={14} className="text-cyan-400" />
              <span>PREUZMI TXT LISTU ZA GITHUB</span>
            </button>
          </div>

          <div className="mt-4 flex justify-between items-center text-[11px] pt-2 border-t border-neutral-800">
            <button 
              onClick={resetToFactoryDefaults}
              className="text-red-400 hover:underline cursor-pointer"
            >
              Vrati na fabricke vrednosti (Rasa, 7. rodjendan)
            </button>
            <span className="text-neutral-500 italic">Vrednosti se prenose preko linka!</span>
          </div>

          {/* Status Alert for Copying Actions */}
          {copyStatus && (
            <div className="absolute bottom-2 left-2 right-2 bg-yellow-400 text-black text-center py-2 text-xs font-bold rounded shadow-lg select-none z-20 animate-bounce">
              🎉 {copyStatus}
            </div>
          )}

        </div>
      ) : (
        /* Tiny helpful tip when admin is closed */
        <p className="text-neutral-500 text-xs text-center font-mono max-w-md select-none">
          💡 Roditelji: Kliknite na dugme <span className="text-yellow-500 font-bold">UREDITE POZIVNICU</span> na vrhu da izmenite datum, vreme i igraonicu, i kopirate link za slanje u roditeljske Viber grupe.
        </p>
      )}

    </div>
  );
}
