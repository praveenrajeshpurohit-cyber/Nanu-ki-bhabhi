import React, { useState, useRef, useEffect } from "react";
import { 
  Heart, 
  Sparkles, 
  Smile, 
  Award, 
  Gift, 
  Volume2, 
  VolumeX, 
  MessageCircle, 
  HelpCircle, 
  Mail,
  Send,
  Sparkle,
  Wifi,
  Coffee
} from "lucide-react";
import { ButterflyCanvas } from "./components/ButterflyCanvas";
import { AppreciationSection } from "./components/AppreciationSection";
import { BondCalculator } from "./components/BondCalculator";
import { TriviaSection } from "./components/TriviaSection";
import { ConfettiCanvas, ConfettiCanvasRef } from "./components/ConfettiCanvas";
import { playWindChime, startAmbientLoop, stopAmbientLoop } from "./utils/audio";

const FUN_QUOTES = [
  "Behind every successful mischief of devar Nanu, there is the silent approval of Bhabhi Ruchika! 😜",
  "A Bhabhi is a sister by marriage, but a direct partner-in-crime in family gossiping! ☕",
  "Ruchika Bhabhi's handmade snacks are scientifically proven to be 100x better than any 5-star restaurant! 🍲",
  "Ruchika Bhabhi: 10/10 rating. Devar certified gold partner for life. 👑",
  "A perfect family recipe: 1 cup of love, 2 cups of patience, and a sweet, amazing Bhabhi to handle Nanu! 🌸",
];

const INITIAL_BANTER = [
  "🦋 System Online: Butterlies are fluttering gently in the wind.",
  "✨ Nanu says: 'Welcome, Ruchika Bhabhi! You are the star of this app.'",
  "☕ Chai Alert: Nanu is waiting at the table with some gossip!"
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"letters" | "certificate" | "quiz">("letters");
  const [banterFeed, setBanterFeed] = useState<string[]>(INITIAL_BANTER);
  const [isMuted, setIsMuted] = useState(true);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [sparkleCount, setSparkleCount] = useState(0);
  const confettiRef = useRef<ConfettiCanvasRef>(null);

  // Auto-rotate quotes
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % FUN_QUOTES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const addBanter = (message: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setBanterFeed((prev) => [`[${time}] ${message}`, ...prev.slice(0, 5)]);
  };

  const handleInteract = (msg: string) => {
    addBanter(msg);
    playWindChime(1.1);
  };

  const toggleAudio = () => {
    if (isMuted) {
      startAmbientLoop();
      setIsMuted(false);
      addBanter("🎵 Music Activated: Warm ambient arpeggios enabled.");
      playWindChime(1.2);
    } else {
      stopAmbientLoop();
      setIsMuted(true);
      addBanter("🔇 Music Paused.");
    }
  };

  const triggerMassiveCelebration = () => {
    if (confettiRef.current) {
      confettiRef.current.triggerShower();
    }
    playWindChime(1.0);
    setSparkleCount(prev => prev + 15);
    addBanter("🎉 Shower of Hearts! Bhabhi Ruchika is being celebrated!");
  };

  const handleButterflyClick = (colorName: string) => {
    playWindChime(Math.random() * 0.4 + 0.9);
    addBanter(`🦋 Sparkled a ${colorName} butterfly!`);
    setSparkleCount(prev => prev + 1);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#fdf2f8] overflow-x-hidden flex flex-col justify-between selection:bg-rose-200 text-[#4a1d1d]">
      
      {/* Immersive Theme Ambient Blurs */}
      <div className="absolute inset-0 pointer-events-none opacity-50 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-pink-200 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-rose-200 rounded-full blur-[140px]" />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px]" />
      </div>

      {/* Decorative large aesthetic vector shapes floating in background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
        {/* Soft hearts */}
        <div className="absolute top-[15%] left-[5%] w-12 h-12 text-rose-400 rotate-[-15deg] animate-ambient-float">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </div>
        <div className="absolute top-[35%] right-[8%] w-16 h-16 text-pink-300 rotate-12 animate-ambient-float [animation-delay:2s]">
          <svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 40 C 20 0, 0 40, 50 100 C 100 40, 80 0, 50 40"/></svg>
        </div>
        <div className="absolute bottom-[25%] left-[8%] w-16 h-16 text-purple-300 rotate-[-30deg] animate-ambient-float [animation-delay:4s]">
          <svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 40 C 20 0, 0 40, 50 100 C 100 40, 80 0, 50 40"/></svg>
        </div>
        <div className="absolute bottom-[12%] right-[12%] w-14 h-14 text-rose-300 rotate-[45deg] animate-ambient-float [animation-delay:1s]">
          <svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 20 C 30 10, 10 30, 10 50 C 10 80, 50 90, 50 90 C 50 90, 90 80, 90 50 C 90 30, 70 10, 50 20"/></svg>
        </div>
      </div>
      
      {/* Background/Foreground interactive flying butterflies canvas */}
      <ButterflyCanvas onButterflyClick={handleButterflyClick} />

      {/* Floating Canvas-based Heart Confetti Shower */}
      <ConfettiCanvas ref={confettiRef} />

      {/* Top Navigation / Aesthetic Header */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-4 pt-6 pb-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-xl animate-bounce">🌸</span>
          <span className="font-serif font-bold text-sm sm:text-base tracking-[0.2em] uppercase text-rose-800">
            RUCHIKA & NANU
          </span>
        </div>

        {/* Ambient audio and sparkle dashboard */}
        <div className="flex items-center gap-3">
          {/* Sparkles count */}
          <div className="bg-white/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/60 flex items-center gap-1.5 text-xs text-rose-800 font-semibold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin-slow" />
            <span>{sparkleCount} Wishes Sent</span>
          </div>

          <button
            id="toggle-audio-button"
            onClick={toggleAudio}
            className={`p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
              !isMuted 
                ? "bg-rose-200/50 border-rose-300/60 text-rose-800 shadow-inner scale-95" 
                : "bg-white/40 border-white/60 text-rose-700/70 hover:bg-white/60 hover:text-rose-800"
            }`}
            title={isMuted ? "Unmute Ambient Music" : "Mute Music"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-20 w-full max-w-6xl mx-auto px-4 py-4 flex-grow flex flex-col justify-center gap-6">
        
        {/* Banner Section - Redesigned with the "Immersive UI" Signature Headings */}
        <section className="text-center max-w-3xl mx-auto flex flex-col items-center mb-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-rose-500/80 block">
              To My Dearest Bhabhi
            </span>
            <h1 className="text-5xl sm:text-7xl font-serif italic text-rose-900 leading-tight tracking-tight font-medium">
              Ruchika
            </h1>
            <div className="w-12 h-[2px] bg-rose-300 mx-auto my-3" />
          </div>
          
          <p className="font-serif text-lg sm:text-2xl font-light leading-relaxed italic text-rose-800/90 max-w-xl">
            &ldquo;You aren't just a sister-in-law, you are the best bhabhi in the whole world.&rdquo;
          </p>
          
          <p className="font-sans text-xs sm:text-sm text-rose-700/80 mt-3 max-w-2xl leading-relaxed">
            Thank you for bringing so much grace, laughter, and warmth into our family. 
            This interactive butterfly appreciation suite is lovingly created by your favorite devar <span className="font-bold text-rose-900">Nanu</span>.
          </p>
        </section>

        {/* Dynamic Bento Board with Immersive Glassmorphism */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-2">
          
          {/* Left Column: Sibling Frame & Banter (4 grid cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Aesthetic Polaroid Frame with Glassmorphism */}
            <div className="bg-white/40 backdrop-blur-md p-5 pb-7 rounded-[32px] shadow-xl border border-white/60 flex flex-col items-center text-center transform hover:rotate-1 transition-transform duration-300 group">
              {/* Image Box (Placeholder styled with high contrast visual elements) */}
              <div className="relative w-full aspect-square rounded-[24px] bg-gradient-to-br from-pink-100/60 via-rose-100/50 to-amber-100/60 flex flex-col items-center justify-center p-6 border border-white/40 overflow-hidden">
                {/* Floating visual items in frame */}
                <div className="absolute top-3 left-3 text-2xl opacity-60 animate-bounce">🦋</div>
                <div className="absolute bottom-3 right-3 text-2xl opacity-60 animate-bounce delay-1000">🌸</div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl animate-pulse">👑</div>
                
                {/* Visual Label */}
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-500/80 font-sans mt-24">
                  Bhabhi & Devar
                </span>
                <span className="text-2xl font-serif text-rose-900 font-bold mt-1">
                  Ruchika & Nanu
                </span>
                
                {/* Mini background glows */}
                <div className="absolute w-24 h-24 bg-pink-300/30 rounded-full blur-xl -top-4 -right-4" />
                <div className="absolute w-24 h-24 bg-amber-300/30 rounded-full blur-xl -bottom-4 -left-4" />
              </div>

              {/* Polaroid Caption */}
              <div className="w-full mt-4 flex flex-col items-center">
                <span className="font-serif italic text-rose-800 text-lg font-bold">
                  Perfect Bond Forever 💖
                </span>
                <span className="text-3xs uppercase tracking-[0.2em] text-rose-400 font-bold mt-1">
                  Devar-Bhabhi verified
                </span>
              </div>
            </div>

            {/* Funny & Heartwarming Sibling Quote Rotator with Glassmorphic Border */}
            <div className="bg-white/40 backdrop-blur-md p-5 rounded-[24px] shadow-lg border border-white/60 relative min-h-[140px] flex flex-col justify-between">
              <div className="absolute top-3 right-3">
                <Sparkle className="w-4 h-4 text-rose-500 animate-spin-slow" />
              </div>

              <div>
                <span className="text-3xs font-bold uppercase tracking-[0.2em] text-rose-500 block mb-1">
                  Bond Fact of the Day
                </span>
                <p 
                  id="sibling-quote-text"
                  className="text-xs sm:text-sm text-rose-900 font-serif leading-relaxed italic transition-all duration-300"
                >
                  &ldquo;{FUN_QUOTES[quoteIndex]}&rdquo;
                </p>
              </div>

              <div className="flex justify-between items-center mt-3 pt-2 border-t border-rose-200/30">
                <button
                  id="cycle-quote-button"
                  onClick={() => {
                    setQuoteIndex((prev) => (prev + 1) % FUN_QUOTES.length);
                    handleInteract("Cycled to next sibling quote!");
                  }}
                  className="text-3xs uppercase font-bold text-rose-600 hover:text-rose-800 cursor-pointer transition-colors duration-200 tracking-wider"
                >
                  Next Fact ➔
                </button>
                <span className="text-3xs text-rose-400 font-mono font-bold">
                  {quoteIndex + 1} / {FUN_QUOTES.length}
                </span>
              </div>
            </div>

            {/* Live Banter Feed - Custom Glassmorphic Dark styling */}
            <div className="bg-[#4a1d1d]/90 text-rose-100 p-5 rounded-[24px] shadow-xl border border-white/20 flex flex-col h-[200px] justify-between">
              <div className="flex justify-between items-center pb-2 border-b border-rose-900/30">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                  <span className="text-xs font-bold tracking-[0.1em] uppercase font-sans text-rose-300">
                    Banter Chat Status
                  </span>
                </div>
                <Wifi className="w-3.5 h-3.5 text-rose-400" />
              </div>

              <div className="flex-grow overflow-y-auto py-2 flex flex-col gap-1.5 custom-scrollbar font-mono text-[11px] text-rose-200/90 leading-normal pr-1 select-none">
                {banterFeed.map((banter, idx) => (
                  <div key={idx} className="border-l-2 border-rose-400/40 pl-2 py-0.5">
                    {banter}
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-rose-900/30 flex justify-between items-center">
                <span className="text-3xs text-rose-400 uppercase tracking-widest font-mono font-semibold">
                  Active Feed
                </span>
                <button
                  id="send-tea-request"
                  onClick={() => handleInteract("Nanu requested Bhabhi's special masala tea! ☕")}
                  className="text-2xs bg-rose-500/20 border border-rose-300/30 hover:bg-rose-500/40 text-rose-100 font-bold px-2.5 py-1 rounded-lg transition-all duration-200 cursor-pointer flex items-center gap-1"
                >
                  <Coffee className="w-3 h-3 text-amber-300" /> Order Chai ☕
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Tabs & Features (8 grid cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Horizontal custom tab bar using glassmorphism styling */}
            <div className="bg-white/40 backdrop-blur-md p-1.5 rounded-[24px] border border-white/60 flex shadow-md">
              <button
                id="tab-letters"
                onClick={() => {
                  setActiveTab("letters");
                  handleInteract("Switched to Secret Envelopes tab.");
                }}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-[18px] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "letters"
                    ? "bg-rose-600 text-white shadow-md shadow-rose-200"
                    : "text-rose-800/80 hover:text-rose-950 hover:bg-white/40"
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Sweet Letters</span>
              </button>

              <button
                id="tab-certificate"
                onClick={() => {
                  setActiveTab("certificate");
                  handleInteract("Switched to Honor Certificate tab.");
                }}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-[18px] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "certificate"
                    ? "bg-rose-600 text-white shadow-md shadow-rose-200"
                    : "text-rose-800/80 hover:text-rose-950 hover:bg-white/40"
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Honor Certificate</span>
              </button>

              <button
                id="tab-quiz"
                onClick={() => {
                  setActiveTab("quiz");
                  handleInteract("Switched to Sibling Love Quiz tab.");
                }}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-[18px] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "quiz"
                    ? "bg-rose-600 text-white shadow-md shadow-rose-200"
                    : "text-rose-800/80 hover:text-rose-950 hover:bg-white/40"
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Sibling Quiz</span>
              </button>
            </div>

            {/* Tab Render Area */}
            <div className="flex-grow flex flex-col justify-center">
              {activeTab === "letters" && (
                <div className="animate-fadeIn">
                  <AppreciationSection onInteract={handleInteract} />
                </div>
              )}
              {activeTab === "certificate" && (
                <div className="animate-fadeIn">
                  <BondCalculator onInteract={handleInteract} onSpawnConfetti={triggerMassiveCelebration} />
                </div>
              )}
              {activeTab === "quiz" && (
                <div className="animate-fadeIn">
                  <TriviaSection onInteract={handleInteract} onSpawnConfetti={triggerMassiveCelebration} />
                </div>
              )}
            </div>

            {/* Bottom Special Callout Card with Immersive Aesthetic Overlay */}
            <div className="bg-gradient-to-r from-rose-600 to-pink-600 text-white p-6 rounded-[32px] shadow-xl border border-white/20 relative overflow-hidden">
              {/* Background graphic glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-center sm:text-left">
                  <div className="p-3 bg-white/20 rounded-[20px] shadow-inner shrink-0 hidden sm:block">
                    <Heart className="w-8 h-8 text-white animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold italic">
                      Is Bhabhi Ruchika Smiling?
                    </h3>
                    <p className="text-xs text-white/80 max-w-sm mt-0.5">
                      Send a magical flower wave to instantly flood her screen with butterflies and custom sibling love sparkles!
                    </p>
                  </div>
                </div>
                
                <button
                  id="celebrate-all-button"
                  onClick={triggerMassiveCelebration}
                  className="bg-white text-rose-700 hover:bg-rose-50 font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-all duration-300 cursor-pointer shrink-0 active:scale-95 flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
                  <span>Shower Love Wishes!</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Footer styled to match aesthetic */}
      <footer className="relative z-20 w-full max-w-6xl mx-auto px-4 py-6 border-t border-rose-200/40 text-center flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
        <p className="text-xs text-rose-800/60 font-sans">
          © 2026 Crafted with pure love by devar <span className="font-semibold text-rose-600">Nanu</span> for the Best Bhabhi in the World.
        </p>
        <div className="flex gap-4">
          <span className="text-2xs text-rose-500/60 font-bold tracking-wider">#BestBhabhiRuchika</span>
          <span className="text-2xs text-rose-500/60 font-bold tracking-wider">#ProudDevarNanu</span>
        </div>
      </footer>
    </div>
  );
}
