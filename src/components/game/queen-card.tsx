import React from "react";
import { QueenCard as QueenType, House } from "@/types";
import { Card, CardFace } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// --- Visual Assets ---

const HOUSE_STYLES: Record<House, string> = {
  COMEDY:
    "from-yellow-300 via-yellow-500 to-orange-500 border-yellow-300 shadow-yellow-500/50",
  GLAMOUR:
    "from-pink-300 via-pink-500 to-rose-600 border-pink-300 shadow-pink-500/50",
  VILLAINS:
    "from-gray-700 via-slate-800 to-black border-slate-500 shadow-slate-500/50",
  CUNT: "from-purple-400 via-purple-600 to-indigo-900 border-purple-400 shadow-purple-500/50",
  ODDITIES:
    "from-lime-400 via-green-500 to-emerald-700 border-lime-400 shadow-green-500/50",
  ASSASSINS:
    "from-red-500 via-red-600 to-red-900 border-red-500 shadow-red-500/50",
};

// Emoji avatars if images fail (or by default)
const QUEEN_EMOJIS: Record<string, string> = {
  "Bianca Del Rio": "🤡",
  "Bob The Drag Queen": "👛",
  "Trixie Mattel": "👱‍♀️",
  "Sasha Colby": "🌺",
  "Phi Phi O'Hara": "👿",
  "Mistress Isabelle Brooks": "🧸",
  Alaska: "👽",
  "Shea Couleé": "💎",
  "Yvie Oddly": "🤪",
  "Willow Pill": "🍄",
  "Alyssa Edwards": "💃",
  "Kennedy Davenport": "🐓",
};

interface QueenCardProps {
  queen: QueenType;
  variant?: "mini" | "hero"; // 'mini' for opponents, 'hero' for player
}

export const QueenCardDisplay: React.FC<QueenCardProps> = ({
  queen,
  variant = "mini",
}) => {
  const houseStyle = HOUSE_STYLES[queen.house] || "from-gray-400 to-gray-600";
  const emoji = QUEEN_EMOJIS[queen.name] || "👑";

  // Size classes based on variant
  const sizeClasses = variant === "hero" ? "w-48 h-72 z-10" : "w-32 h-48";

  return (
    <div
      className={cn(
        "relative transition-all duration-700 perspective-1000",
        sizeClasses,
        // Apply shake and grayscale when eliminated
        queen.isEliminated && "animate-shake-grayscale grayscale opacity-80",
      )}
    >
      <Card isFlipped={queen.isEliminated} className="w-full h-full">
        {/* --- ACTIVE SIDE (Front) --- */}
        <CardFace
          side="front"
          className={cn(
            "border-4 bg-gradient-to-br flex flex-col shadow-xl",
            houseStyle,
          )}
        >
          {/* Header Badge */}
          <div className="bg-black/80 text-white text-[10px] font-black uppercase text-center py-1 tracking-widest backdrop-blur-md">
            {queen.house}
          </div>

          {/* Main Visual */}
          <div className="flex-1 relative flex items-center justify-center bg-white/10 backdrop-blur-sm m-2 rounded-lg border border-white/20 overflow-hidden group">
            <span
              className={cn(
                "drop-shadow-lg transition-transform duration-300 group-hover:scale-110",
                variant === "hero" ? "text-8xl" : "text-5xl",
              )}
            >
              {emoji}
            </span>

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Info Section */}
          <div className="p-3 bg-black/80 text-center flex-none min-h-[30%] flex flex-col justify-center">
            <h3
              className={cn(
                "font-black uppercase text-white leading-none mb-1",
                variant === "hero" ? "text-lg" : "text-xs",
              )}
            >
              {queen.name}
            </h3>
            {variant === "hero" && (
              <p className="text-[10px] italic text-pink-200 leading-snug line-clamp-2">
                "{queen.activeQuote}"
              </p>
            )}
          </div>
        </CardFace>

        {/* --- ELIMINATED SIDE (Back) --- */}
        <CardFace
          side="back"
          className="bg-slate-950 border-4 border-slate-700 flex flex-col items-center justify-center p-4 shadow-inner"
        >
          <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-20 mix-blend-overlay" />

          <div className="relative z-10 text-center space-y-2">
            <div className="text-6xl animate-pulse opacity-50 grayscale">
              {emoji}
            </div>

            {/* Big Red X Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-9xl text-red-600 font-bold opacity-80 rotate-12 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
                X
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-red-500 font-black uppercase text-sm tracking-[0.2em] border-b-2 border-red-500 inline-block pb-1">
                Sashay Away
              </h2>
              <p className="text-slate-400 text-[10px] mt-2 italic px-2">
                "{queen.sashayQuote}"
              </p>
            </div>
          </div>
        </CardFace>
      </Card>
    </div>
  );
};
