// src/components/game/turn-indicator.tsx
import React, { useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip"; // Import Tooltip
import { SurvivalGuideModal } from "@/components/modals/survival-guide-modal"; // Import Modal
import { cn } from "@/lib/utils";

export const TurnIndicator = () => {
  const { players, currentTurnIndex, phase, passTurn } = useGameStore();
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const currentPlayer = players[currentTurnIndex];
  const humanPlayer = players.find((p) => p.isHuman);

  if (!currentPlayer) return null;

  const isMyTurn = currentPlayer.id === humanPlayer?.id;

  // Helper for Phase Tooltips
  const PhaseBadge = ({
    activePhase,
    label,
    tooltip,
  }: {
    activePhase: string;
    label: string;
    tooltip: string;
  }) => {
    const isActive = phase === activePhase && isMyTurn;
    return (
      <Tooltip content={tooltip} position="bottom">
        <div
          className={cn(
            "px-3 py-1 rounded-full text-xs font-bold uppercase transition-all duration-300 border",
            isActive
              ? "bg-pink-500 text-white border-pink-400 shadow-[0_0_10px_rgba(236,72,153,0.6)] scale-110"
              : "bg-black/50 text-white/30 border-transparent",
          )}
        >
          {label}
        </div>
      </Tooltip>
    );
  };

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50 flex flex-col items-center pointer-events-none">
        {/* Banner */}
        <div className="pointer-events-auto bg-gradient-to-r from-purple-900/95 via-black/95 to-purple-900/95 text-white pl-8 pr-4 py-2 rounded-b-2xl shadow-2xl border-b border-pink-500/30 backdrop-blur-md flex items-center gap-6">
          {/* Avatar & Name */}
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "w-3 h-3 rounded-full shadow-[0_0_8px_currentColor]",
                isMyTurn
                  ? "bg-green-400 text-green-400 animate-pulse"
                  : "bg-red-500 text-red-500",
              )}
            />
            <div className="text-center">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-pink-200/70">
                Current Turn
              </h2>
              <div
                className={cn(
                  "text-lg font-black uppercase tracking-tight leading-none",
                  isMyTurn ? "text-yellow-400" : "text-white",
                )}
              >
                {isMyTurn ? "YOU" : currentPlayer.name}
              </div>
            </div>
          </div>

          {/* Phase Trackers (Breadcrumbs) */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-6">
            <PhaseBadge
              activePhase="READING"
              label="1. Read"
              tooltip="STEAL: Click an opponent to take a card."
            />
            <div className="w-4 h-[1px] bg-white/10" />
            <PhaseBadge
              activePhase="SLAYING"
              label="2. Slay"
              tooltip="PLAY: Click a card in your hand to use it."
            />
            <div className="w-4 h-[1px] bg-white/10" />
            <PhaseBadge
              activePhase="DRAWING"
              label="3. Tea"
              tooltip="DRAW: Click the deck to end your turn."
            />
          </div>

          {/* Help Button */}
          <div className="border-l border-white/10 pl-4 ml-2">
            <button
              onClick={() => setIsGuideOpen(true)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-pink-500 hover:text-white flex items-center justify-center transition-all duration-200 text-xs font-bold border border-white/20"
            >
              ?
            </button>
          </div>
        </div>

        {/* Pass Turn Button (Contextual) */}
        {isMyTurn && phase === "SLAYING" && (
          <div className="mt-4 pointer-events-auto animate-in fade-in slide-in-from-top-4">
            <Button
              variant="secondary"
              onClick={passTurn}
              className="shadow-2xl text-xs py-1 h-8"
            >
              Skip Playing & Draw ➔
            </Button>
          </div>
        )}
      </div>

      {/* Guide Modal */}
      <SurvivalGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </>
  );
};
