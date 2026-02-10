// src/app/page.tsx
"use client";

import React, { useEffect } from "react";
import { useGameStore } from "@/store/gameStore";

// Components
import { TurnIndicator } from "@/components/game/turn-indicator";
import { OpponentArea } from "@/components/game/opponent-area";
import { DeckArea } from "@/components/game/deck-area";
import { PlayerHand } from "@/components/game/player-hand";
import { GameLog } from "@/components/game/game-log";
import { MainStageModal } from "@/components/modals/main-stage-modal";
import { WinnerModal } from "@/components/modals/winner-modal";
import { CharacterSelection } from "@/components/screens/character-selection";

export default function GamePage() {
  const { initializeGame, phase } = useGameStore();

  // Initialize store once on mount
  useEffect(() => {
    // We only init if we are in the default "SETUP" phase
    if (phase === "SETUP") {
      initializeGame();
    }
  }, [initializeGame, phase]);

  // Render Selection Screen if in SELECTION phase
  if (phase === "SELECTION") {
    return <CharacterSelection />;
  }

  // Render Main Game
  return (
    <main className="relative min-h-screen w-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900 via-slate-900 to-black overflow-hidden selection:bg-pink-500 selection:text-white">
      {/* --- UI LAYER --- */}
      <TurnIndicator />
      <GameLog />

      {/* --- GAME LAYER --- */}
      <div className="relative z-10 flex flex-col h-screen pt-20 pb-4">
        {/* Top: Opponents */}
        <div className="flex-none">
          <OpponentArea />
        </div>

        {/* Middle: Deck & Field */}
        <div className="flex-1 flex items-center justify-center">
          <DeckArea />
        </div>

        {/* Bottom: Player Hand */}
        <div className="flex-none h-48">
          <PlayerHand />
        </div>
      </div>

      {/* --- MODAL LAYER --- */}
      <MainStageModal />
      <WinnerModal />

      {/* --- BACKGROUND FX (Optional) --- */}
      <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
    </main>
  );
}
