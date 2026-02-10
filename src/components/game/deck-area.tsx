// components/game/deck-area.tsx
import React from "react";
import { useGameStore } from "@/store/gameStore";
import { ActionCardDisplay } from "@/components/game/action-card";
import { Card, CardFace } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const DeckArea = () => {
  const { deck, discardPile, players, currentTurnIndex, phase, drawCard } =
    useGameStore();
  const humanPlayer = players.find((p) => p.isHuman);
  const isMyTurn = players[currentTurnIndex]?.id === humanPlayer?.id;
  const isDrawingPhase = isMyTurn && phase === "DRAWING";

  const topDiscard = discardPile[0];

  return (
    <div className="flex items-center justify-center gap-12 my-8 perspective-1000">
      {/* DRAW PILE */}
      <div className="relative group">
        <div
          onClick={() => isDrawingPhase && drawCard()}
          className={cn(
            "relative w-32 h-48 rounded-xl bg-gradient-to-br from-pink-600 to-purple-800 border-4 border-white/20 shadow-xl transition-all duration-300",
            // Pile effect (stacking)
            "before:absolute before:inset-0 before:bg-purple-900 before:rounded-xl before:-z-10 before:translate-x-1 before:translate-y-1",
            "after:absolute after:inset-0 after:bg-purple-950 after:rounded-xl after:-z-20 after:translate-x-2 after:translate-y-2",
            // Interaction
            isDrawingPhase
              ? "cursor-pointer hover:-translate-y-2 hover:shadow-pink-500/50 ring-4 ring-pink-400 animate-bounce-slow"
              : "opacity-90",
          )}
        >
          {/* Deck Logo / Pattern */}
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 opacity-50">
            <span className="text-4xl">💄</span>
            <span className="font-black text-white/50 text-xs mt-2 tracking-widest uppercase">
              All Stars
            </span>
            <span className="text-[10px] text-white/30 mt-1">
              {deck.length} Left
            </span>
          </div>
        </div>

        {/* Draw Tooltip */}
        {isDrawingPhase && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-pink-600 px-3 py-1 rounded-full font-bold text-xs shadow-lg animate-bounce">
            Grab some Tea!
          </div>
        )}
      </div>

      {/* DISCARD PILE */}
      <div className="relative w-32 h-48">
        {topDiscard ? (
          <div className="absolute inset-0 rotate-6 transition-transform">
            <ActionCardDisplay card={topDiscard} disabled />
          </div>
        ) : (
          <div className="w-full h-full border-2 border-dashed border-white/20 rounded-xl flex items-center justify-center">
            <span className="text-white/20 text-xs font-bold uppercase">
              Discard
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
