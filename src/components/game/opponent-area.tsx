// components/game/opponent-area.tsx
import React from "react";
import { useGameStore } from "@/store/gameStore";
import { QueenCardDisplay } from "@/components/game/queen-card";
import { cn } from "@/lib/utils";

export const OpponentArea = () => {
  const { players, currentTurnIndex, phase, stealCard } = useGameStore();
  const humanPlayer = players.find((p) => p.isHuman);
  const opponents = players.filter((p) => !p.isHuman);

  const isMyTurn = players[currentTurnIndex]?.id === humanPlayer?.id;
  const isReadingPhase = isMyTurn && phase === "READING";

  return (
    <div className="flex justify-center gap-8 p-4 w-full overflow-x-auto">
      {opponents.map((bot) => {
        const isCurrentTurn = players[currentTurnIndex]?.id === bot.id;

        return (
          <div
            key={bot.id}
            onClick={() => {
              if (isReadingPhase && bot.hand.length > 0) {
                stealCard(bot.id);
              }
            }}
            className={cn(
              "relative flex flex-col items-center p-4 rounded-xl transition-all duration-300 border-2",
              // Highlight active player
              isCurrentTurn
                ? "bg-yellow-100/20 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)]"
                : "border-transparent hover:bg-white/5",
              // Cursor pointer if selectable for stealing
              isReadingPhase && bot.hand.length > 0
                ? "cursor-pointer hover:scale-105 hover:shadow-pink-500/50 hover:border-pink-500 animate-pulse"
                : "",
            )}
          >
            {/* Bot Name Badge */}
            <div
              className={cn(
                "absolute -top-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm z-20",
                isCurrentTurn
                  ? "bg-yellow-400 text-black"
                  : "bg-slate-700 text-white",
              )}
            >
              {bot.name}
            </div>

            {/* Queens Grid */}
            <div className="flex gap-2 mb-2">
              {bot.queens.map((queen) => (
                <div key={queen.id} className="scale-50 origin-top -mb-28 w-40">
                  <QueenCardDisplay queen={queen} />
                </div>
              ))}
            </div>

            {/* Hidden Hand Count */}
            <div className="mt-28 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
              <div className="w-3 h-4 bg-pink-500 rounded-sm"></div>
              <span className="text-white text-xs font-mono">
                {bot.hand.length} Cards
              </span>
            </div>

            {/* Steal Prompt Overlay */}
            {isReadingPhase && bot.hand.length > 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-xl z-30">
                <span className="text-pink-400 font-black text-xl uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">
                  READ HER!
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
