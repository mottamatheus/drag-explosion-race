// components/modals/main-stage-modal.tsx
import React, { useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import { QueenCardDisplay } from "@/components/game/queen-card";
import { cn } from "@/lib/utils";

export const MainStageModal = () => {
  const { players, phase, castVote } = useGameStore();
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  const humanPlayer = players.find((p) => p.isHuman);

  // Only show if it's the Voting Phase
  if (phase !== "VOTING" || !humanPlayer) return null;

  // If human is eliminated, they might just be watching (or Jury duty in v2)
  if (humanPlayer.isEliminated) return null;

  const validTargets = players.filter(
    (p) => !p.isEliminated && p.id !== humanPlayer.id,
  );

  const handleVote = () => {
    if (selectedTarget && humanPlayer) {
      // Ensure humanPlayer exists
      setHasVoted(true);
      castVote(humanPlayer.id, selectedTarget); // Pass human ID!
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-500">
      {/* Content Container */}
      <div className="max-w-4xl w-full p-8 flex flex-col items-center text-center space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)] uppercase tracking-tighter">
            The Main Stage
          </h1>
          <p className="text-xl text-white font-light italic opacity-90">
            "The time has come... for you to vote for who should go home."
          </p>
        </div>

        {/* Voting Grid */}
        {!hasVoted ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
            {validTargets.map((player) => (
              <div
                key={player.id}
                onClick={() => setSelectedTarget(player.id)}
                className={cn(
                  "relative group cursor-pointer transition-all duration-300 rounded-xl p-4 border-2 bg-black/50 hover:bg-white/10",
                  selectedTarget === player.id
                    ? "border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)] scale-105"
                    : "border-white/20 hover:border-pink-400",
                )}
              >
                {/* Lipstick Indicator */}
                {selectedTarget === player.id && (
                  <div className="absolute -top-4 -right-4 text-4xl animate-bounce">
                    💄
                  </div>
                )}

                <div className="pointer-events-none">
                  {/* Show their first active queen as representation */}
                  <div className="scale-75 origin-top -mb-10 opacity-80 group-hover:opacity-100 transition-opacity">
                    <QueenCardDisplay
                      queen={
                        player.queens.find((q) => !q.isEliminated) ||
                        player.queens[0]
                      }
                    />
                  </div>
                  <div className="mt-12 text-white font-bold uppercase tracking-widest text-lg">
                    {player.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-6 py-12">
            <div className="w-24 h-24 border-t-4 border-pink-500 border-solid rounded-full animate-spin"></div>
            <p className="text-2xl font-bold text-white blink">
              Tallying the votes...
            </p>
          </div>
        )}

        {/* Confirm Button */}
        {!hasVoted && (
          <Button
            size="lg"
            variant="danger"
            disabled={!selectedTarget}
            onClick={handleVote}
            className="w-full max-w-md text-2xl py-6 shadow-[0_0_20px_rgba(220,38,38,0.5)]"
          >
            {selectedTarget ? "Cast Your Vote" : "Select a Queen"}
          </Button>
        )}
      </div>
    </div>
  );
};
