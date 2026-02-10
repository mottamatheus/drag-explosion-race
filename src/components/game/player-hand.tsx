// src/components/game/player-hand.tsx
import React from "react";
import { useGameStore } from "@/store/gameStore";
import { ActionCardDisplay } from "@/components/game/action-card";
import { QueenCardDisplay } from "@/components/game/queen-card";
import { cn } from "@/lib/utils";

export const PlayerHand = () => {
  const { players, currentTurnIndex, phase, playCard } = useGameStore();
  const humanPlayer = players.find((p) => p.isHuman);
  const isMyTurn = players[currentTurnIndex]?.id === humanPlayer?.id;
  const isSlayingPhase = isMyTurn && phase === "SLAYING";

  if (!humanPlayer) return null;

  return (
    <>
      {/* --- HERO QUEENS (Moved to Bottom Left) --- */}
      <div className="fixed bottom-4 left-4 z-30 flex flex-col gap-4 pointer-events-auto animate-in slide-in-from-left-20 duration-700">
        {/* Container for Queens - Stacked vertically or small horizontal grid depending on preference */}
        <div className="flex gap-2">
          {humanPlayer.queens.map((queen) => (
            <div
              key={queen.id}
              className="transform hover:scale-110 hover:z-50 transition-all duration-300 origin-bottom-left"
            >
              {/* Slightly smaller 'Hero' variant to save space, but still detailed */}
              <div className="scale-75 origin-bottom-left">
                <QueenCardDisplay queen={queen} variant="hero" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- HAND OF CARDS (Centered Bottom) --- */}
      <div className="fixed bottom-0 left-0 right-0 p-4 flex justify-center items-end z-40 pointer-events-none">
        <div className="flex -space-x-12 hover:-space-x-4 transition-all duration-300 pointer-events-auto pb-2">
          {humanPlayer.hand.map((card, index) => (
            <div
              key={card.id}
              className={cn(
                "transition-transform duration-300 origin-bottom hover:z-50",
                // Lift card if active phase, else just hover effect
                isSlayingPhase
                  ? "cursor-pointer hover:-translate-y-12"
                  : "opacity-90 grayscale hover:grayscale-0 hover:-translate-y-4",
              )}
              style={{
                zIndex: index,
                // Subtle fan effect
                transform: `rotate(${(index - humanPlayer.hand.length / 2) * 5}deg)`,
              }}
            >
              <ActionCardDisplay
                card={card}
                disabled={!isSlayingPhase}
                onClick={() => {
                  if (isSlayingPhase) {
                    playCard(card.id);
                  }
                }}
              />
            </div>
          ))}
        </div>

        {/* Empty Hand State */}
        {humanPlayer.hand.length === 0 && (
          <div className="mb-10 p-4 bg-black/50 rounded-lg text-white backdrop-blur-sm border border-white/10">
            <p className="italic text-sm text-pink-200">
              Your hand is empty! Read someone!
            </p>
          </div>
        )}
      </div>
    </>
  );
};
