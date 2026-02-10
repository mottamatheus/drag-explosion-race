// src/components/screens/character-selection.tsx
import React from "react";
import { QUEENS_DATA } from "@/data/queens";
import { House } from "@/types";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";

// Helper: Group queens by house
const getQueensByHouse = () => {
  const groups: Record<string, typeof QUEENS_DATA> = {};
  QUEENS_DATA.forEach((q) => {
    if (!groups[q.house]) groups[q.house] = [];
    groups[q.house].push(q);
  });
  return groups;
};

const HOUSE_STYLES: Record<House, string> = {
  COMEDY: "from-yellow-400 to-orange-500 ring-yellow-400",
  GLAMOUR: "from-pink-400 to-rose-500 ring-pink-400",
  VILLAINS: "from-slate-700 to-black ring-slate-500",
  CUNT: "from-purple-500 to-indigo-600 ring-purple-500",
  ODDITIES: "from-green-400 to-emerald-600 ring-green-400",
  ASSASSINS: "from-red-500 to-red-700 ring-red-500",
};

export const CharacterSelection = () => {
  const { selectHouse } = useGameStore();
  const queensByHouse = getQueensByHouse();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-purple-950 to-black">
      {/* Header */}
      <div className="text-center mb-12 space-y-4 animate-in fade-in slide-in-from-top-10 duration-700">
        <h1 className="text-6xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
          The Casting Call
        </h1>
        <p className="text-xl text-pink-200 font-light tracking-widest uppercase">
          Choose your House, Start your Engine
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {(Object.keys(queensByHouse) as House[]).map((house) => {
          const queens = queensByHouse[house];
          const gradient = HOUSE_STYLES[house];

          return (
            <div
              key={house}
              onClick={() => selectHouse(house)}
              className={cn(
                "group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-2",
                "bg-gradient-to-br border-2 border-white/10 hover:border-white/50 hover:shadow-2xl hover:shadow-white/10",
                "flex flex-col h-64",
              )}
            >
              {/* Background Gradient */}
              <div
                className={cn(
                  "absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-br",
                  gradient,
                )}
              />

              {/* House Title */}
              <div className="relative z-10 p-4 border-b border-white/10 bg-black/40 backdrop-blur-sm">
                <h2 className="text-xl font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <span
                    className={cn(
                      "w-3 h-3 rounded-full bg-gradient-to-br",
                      gradient,
                    )}
                  />
                  House of {house}
                </h2>
              </div>

              {/* Queens Preview */}
              <div className="relative z-10 flex-1 flex items-center justify-center gap-4 p-4">
                {queens.map((q) => (
                  <div
                    key={q.name}
                    className="flex flex-col items-center text-center space-y-2"
                  >
                    {/* Placeholder Avatar */}
                    <div
                      className={cn(
                        "w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center text-2xl shadow-lg bg-black/50",
                        gradient,
                      )}
                    >
                      👑
                    </div>
                    <span className="text-xs font-bold text-white/90 uppercase w-20 leading-tight">
                      {q.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hover CTA */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <span className="px-6 py-2 rounded-full border border-white/50 text-white font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md">
                  Select Team
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
