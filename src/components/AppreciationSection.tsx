import React, { useState } from "react";
import * as Icons from "lucide-react";
import { appreciationNotes } from "../data";
import { AppreciationNote } from "../types";

interface AppreciationSectionProps {
  onInteract: (msg: string) => void;
}

export const AppreciationSection: React.FC<AppreciationSectionProps> = ({ onInteract }) => {
  const [selectedNote, setSelectedNote] = useState<AppreciationNote | null>(null);

  const handleCardClick = (note: AppreciationNote) => {
    setSelectedNote(note);
    onInteract(`Opened letter: "${note.title}"`);
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <span className="text-xs font-semibold tracking-[0.3em] uppercase text-rose-500/80 block">
          🌸 Sweet Message Envelopes 🌸
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif italic text-rose-900 mt-2 font-medium">
          Tap an Envelope to Reveal Hearts
        </h2>
        <div className="w-8 h-[1px] bg-rose-300 mx-auto my-2" />
        <p className="text-xs sm:text-sm text-rose-700/80 font-sans">
          Each envelope contains a sweet, heartfelt truth about why you are the best Bhabhi.
        </p>
      </div>

      {/* Grid of Aesthetic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {appreciationNotes.map((note, index) => {
          const IconComponent = (Icons as any)[note.icon] || Icons.Heart;
          return (
            <button
              key={note.id}
              id={`note-card-${note.id}`}
              onClick={() => handleCardClick(note)}
              className="interactive-card group relative overflow-hidden rounded-2xl border border-white/60 bg-white/30 backdrop-blur-md p-5 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-rose-100 cursor-pointer focus:outline-none"
            >
              {/* Background gradient hint */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-100/20 to-pink-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                {/* Envelope Ribbon Icon */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-rose-100/50 rounded-xl group-hover:bg-rose-200/50 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-rose-700 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-2xs font-mono text-rose-400 font-bold">
                    #{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-base font-bold text-rose-900 line-clamp-1 mb-1 group-hover:text-rose-700 transition-colors duration-300">
                    {note.title}
                  </h3>
                  <p className="text-xs text-rose-800/80 line-clamp-3 font-sans">
                    {note.content}
                  </p>
                </div>

                <div className="pt-2 flex items-center text-xs font-semibold text-rose-700 gap-1 mt-auto">
                  <span>Open Letter</span>
                  <Icons.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>

              {/* Decorative top dot */}
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-rose-400/50" />
            </button>
          );
        })}
      </div>

      {/* Letter Modal (Full screen overlay with beautiful aesthetics) */}
      {selectedNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-950/20 backdrop-blur-md transition-all duration-300 animate-fadeIn">
          <div
            id="letter-modal-container"
            className="relative w-full max-w-lg bg-white/60 backdrop-blur-xl rounded-[32px] p-6 sm:p-8 border border-white/80 shadow-2xl overflow-hidden"
          >
            {/* Soft decorative background circles */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-pink-200/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-amber-200/30 rounded-full blur-2xl" />

            {/* Modal Header */}
            <div className="relative z-10 flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-pink-100 rounded-lg">
                  <Icons.HeartHandshake className="w-5 h-5 text-pink-600" />
                </span>
                <span className="text-xs uppercase font-bold tracking-widest text-rose-500 font-sans">
                  From devar Nanu
                </span>
              </div>
              <button
                id="close-letter-button"
                onClick={() => setSelectedNote(null)}
                className="p-1.5 rounded-full bg-white/50 hover:bg-rose-100 hover:text-rose-600 text-rose-700/60 transition-colors duration-200 cursor-pointer"
              >
                <Icons.X className="w-5 h-5" />
              </button>
            </div>

            {/* Letter Content Area */}
            <div className="relative z-10 text-center py-4">
              <div className="inline-block p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-md mb-4 border border-rose-100 animate-bounce">
                {React.createElement((Icons as any)[selectedNote.icon] || Icons.Heart, {
                  className: "w-8 h-8 text-rose-500"
                })}
              </div>

              <h3 className="font-serif text-2xl font-bold text-rose-900 mb-4 px-2 italic">
                {selectedNote.title}
              </h3>

              <div className="relative p-5 bg-white/80 backdrop-blur-sm rounded-2xl border border-rose-200/20 max-h-[220px] overflow-y-auto custom-scrollbar shadow-inner text-left">
                <p className="text-sm sm:text-base text-rose-950 leading-relaxed font-serif italic">
                  &ldquo;{selectedNote.content}&rdquo;
                </p>
              </div>

              {/* Sweet signature */}
              <div className="mt-6 flex flex-col items-center">
                <p className="text-2xs text-rose-400 uppercase tracking-widest font-bold">
                  Verified with love by
                </p>
                <p className="text-xl font-serif italic text-rose-600 font-semibold mt-1">
                  — Your Devar Nanu ✨
                </p>
              </div>
            </div>

            {/* Close action at bottom */}
            <div className="relative z-10 mt-6 flex justify-center">
              <button
                id="close-letter-confirm-button"
                onClick={() => setSelectedNote(null)}
                className="px-6 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs sm:text-sm rounded-full shadow-lg shadow-rose-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Keep Smiling, Bhabhi! 💖
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
