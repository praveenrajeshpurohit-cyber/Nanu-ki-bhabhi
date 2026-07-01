import React, { useState } from "react";
import * as Icons from "lucide-react";
import { bondSuperpowers, devarDuties } from "../data";

interface BondCalculatorProps {
  onInteract: (msg: string) => void;
  onSpawnConfetti: () => void;
}

export const BondCalculator: React.FC<BondCalculatorProps> = ({ onInteract, onSpawnConfetti }) => {
  const [bhabhiName, setBhabhiName] = useState("Ruchika");
  const [devarName, setDevarName] = useState("Nanu");
  
  const [selectedSuperpower, setSelectedSuperpower] = useState(bondSuperpowers[0].id);
  const [selectedDuty, setSelectedDuty] = useState(devarDuties[0].id);
  
  const [certificateGenerated, setCertificateGenerated] = useState(false);

  const activeSuperpower = bondSuperpowers.find(sp => sp.id === selectedSuperpower) || bondSuperpowers[0];
  const activeDuty = devarDuties.find(dd => dd.id === selectedDuty) || devarDuties[0];

  const handleGenerate = () => {
    setCertificateGenerated(true);
    onSpawnConfetti();
    onInteract(`Generated Bond Certificate for Bhabhi ${bhabhiName} & Devar ${devarName}`);
  };

  return (
    <div className="w-full bg-white/30 backdrop-blur-md rounded-[32px] p-6 border border-white/60 shadow-xl relative overflow-hidden">
      {/* Decorative floral corners */}
      <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-rose-300 rounded-tl-lg pointer-events-none opacity-40" />
      <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-rose-300 rounded-br-lg pointer-events-none opacity-40" />

      {!certificateGenerated ? (
        <div className="flex flex-col gap-6">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-rose-500/80 block">
              <Icons.Award className="w-3.5 h-3.5 inline mr-1" /> Bond Certificate Generator
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif italic text-rose-900 mt-2 font-medium">
              Create Your Bhabhi-Devar Bond Record
            </h2>
            <div className="w-8 h-[1px] bg-rose-300 mx-auto my-2" />
            <p className="text-xs text-rose-700/80 font-sans">
              Combine your powers and download your digital appreciation medal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
            {/* Left Side: Inputs */}
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-rose-600 mb-1.5">
                  👸 Bhabhi's Name
                </label>
                <div className="relative">
                  <input
                    id="bhabhi-name-input"
                    type="text"
                    value={bhabhiName}
                    onChange={(e) => setBhabhiName(e.target.value)}
                    placeholder="E.g., Ruchika"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/50 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/50 backdrop-blur-sm text-sm text-rose-950 font-semibold font-sans"
                  />
                  <Icons.Heart className="w-4 h-4 text-rose-500 absolute right-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-rose-600 mb-1.5">
                  🙋‍♂️ Devar's Name
                </label>
                <div className="relative">
                  <input
                    id="devar-name-input"
                    type="text"
                    value={devarName}
                    onChange={(e) => setDevarName(e.target.value)}
                    placeholder="E.g., Nanu"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/50 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/50 backdrop-blur-sm text-sm text-rose-950 font-semibold font-sans"
                  />
                  <Icons.Smile className="w-4 h-4 text-rose-500 absolute right-3.5 top-3.5" />
                </div>
              </div>
            </div>

            {/* Right Side: Selections */}
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-rose-600 mb-1.5">
                  🔮 Select Bhabhi's Superpower
                </label>
                <select
                  id="bhabhi-superpower-select"
                  value={selectedSuperpower}
                  onChange={(e) => setSelectedSuperpower(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/50 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/50 backdrop-blur-sm text-sm text-rose-900 font-semibold cursor-pointer"
                >
                  {bondSuperpowers.map((sp) => (
                    <option key={sp.id} value={sp.id} className="text-rose-950 bg-rose-50">
                      {sp.label}
                    </option>
                  ))}
                </select>
                <p className="text-2xs text-rose-700/70 mt-1 pl-1">
                  {activeSuperpower.desc}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-rose-600 mb-1.5">
                  🎭 Select Devar's Primary Duty
                </label>
                <select
                  id="devar-duty-select"
                  value={selectedDuty}
                  onChange={(e) => setSelectedDuty(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/50 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/50 backdrop-blur-sm text-sm text-rose-900 font-semibold cursor-pointer"
                >
                  {devarDuties.map((dd) => (
                    <option key={dd.id} value={dd.id} className="text-rose-950 bg-rose-50">
                      {dd.label}
                    </option>
                  ))}
                </select>
                <p className="text-2xs text-rose-700/70 mt-1 pl-1">
                  {activeDuty.desc}
                </p>
              </div>
            </div>
          </div>

          <button
            id="generate-certificate-button"
            onClick={handleGenerate}
            className="mt-4 w-full py-3.5 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-rose-200/50 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
          >
            <Icons.Sparkles className="w-4 h-4 animate-spin-slow" /> Generate Best Bhabhi-Devar Bond Certificate
          </button>
        </div>
      ) : (
        /* Certificate View */
        <div className="flex flex-col items-center">
          {/* Certificate Container with high styling */}
          <div
            id="certificate-paper"
            className="w-full max-w-xl bg-gradient-to-b from-[#fffefb] to-[#fffaf2] p-6 sm:p-10 rounded-2xl shadow-xl relative overflow-hidden"
            style={{ borderStyle: "double", borderWidth: "8px", borderColor: "rgba(180, 83, 9, 0.3)" }}
          >
            {/* Delicate background patterns */}
            <div className="absolute inset-0 bg-[radial-gradient(#fecdd3_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Seal */}
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 via-amber-500 to-rose-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-4 animate-pulse">
                <Icons.Award className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xs uppercase tracking-[0.25em] text-amber-800 font-bold mb-1">
                LIFETIME ACHIEVEMENT AWARD
              </h3>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-rose-950 mb-2 border-b border-rose-200/50 pb-2 w-full max-w-sm italic">
                Honorary Certificate
              </h2>

              <p className="text-xs text-rose-700/80 font-sans mb-4">
                This document solemnly declares that
              </p>

              {/* Recipient Bhabhi */}
              <div className="mb-4">
                <h4 className="font-serif text-3xl font-bold text-rose-600 italic">
                  {bhabhiName || "Ruchika"}
                </h4>
                <div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mt-1" />
                <p className="text-xs text-rose-700/80 mt-1 font-sans">
                  has officially been crowned as the
                </p>
                <p className="text-sm font-bold uppercase tracking-wider text-amber-800 mt-1 font-serif">
                  👑 Best Bhabhi in the Whole Wide World 👑
                </p>
              </div>

              <p className="text-xs text-rose-950 font-serif max-w-md mb-6 leading-relaxed">
                For executing the superpower of <span className="font-semibold text-rose-900">{activeSuperpower.label}</span> (<i>{activeSuperpower.desc}</i>), while patiently guiding and sheltering her devar <span className="font-bold text-rose-900">{devarName || "Nanu"}</span>, who performs the vital duty of <span className="font-semibold text-rose-900">{activeDuty.label}</span> (<i>{activeDuty.desc}</i>).
              </p>

              {/* Signatures */}
              <div className="grid grid-cols-2 gap-8 w-full border-t border-rose-200/30 pt-5 mt-2">
                <div className="flex flex-col items-center">
                  <p className="font-serif italic text-rose-600 text-base font-bold">
                    {devarName || "Nanu"}
                  </p>
                  <div className="w-24 h-px bg-rose-200/60 my-1" />
                  <p className="text-3xs uppercase font-bold tracking-wider text-rose-400">
                    Proud Devar (Nanu)
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="font-serif italic text-amber-700 text-base font-bold">
                    100% Verified
                  </p>
                  <div className="w-24 h-px bg-rose-200/60 my-1" />
                  <p className="text-3xs uppercase font-bold tracking-wider text-rose-400">
                    Bond Rating
                  </p>
                </div>
              </div>

              {/* Gold ribbon or footer badge */}
              <div className="mt-6 text-2xs text-amber-700/80 uppercase tracking-widest font-mono font-bold">
                🏆 Sibling Love Association of India 🏆
              </div>
            </div>
          </div>

          {/* Action buttons under certificate */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xl mt-6">
            <button
              id="recreate-certificate-button"
              onClick={() => {
                setCertificateGenerated(false);
                onInteract("Reset Bond Certificate Options");
              }}
              className="flex-1 py-2 px-4 border border-rose-300 hover:bg-white/40 text-rose-700 font-bold text-xs rounded-xl transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Icons.RotateCcw className="w-3.5 h-3.5" /> Customize Again
            </button>
            <button
              id="celebrate-cert-button"
              onClick={() => {
                onSpawnConfetti();
                onInteract("Celebrated certificate with more confetti");
              }}
              className="flex-1 py-2 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Icons.Sparkles className="w-3.5 h-3.5 animate-bounce" /> Shower Sparkles & Confetti!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
