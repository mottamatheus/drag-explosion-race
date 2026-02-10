// components/modals/winner-modal.tsx
import React from "react";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import Confetti from "react-confetti"; // Optional: npm install react-confetti

export const WinnerModal = () => {
  const { getWinner, initializeGame } = useGameStore();
  const winner = getWinner();

  if (!winner) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95">
      <Confetti
        recycle={true}
        numberOfPieces={500}
        colors={["#EC4899", "#F59E0B", "#FFFFFF"]}
      />

      <div className="relative z-10 text-center space-y-8 p-12 bg-gradient-to-b from-purple-900 to-black border-4 border-yellow-400 rounded-3xl shadow-[0_0_100px_rgba(250,204,21,0.5)] max-w-2xl mx-4">
        {/* Crown Icon */}
        <div className="text-8xl animate-bounce mb-4">👑</div>

        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-500 uppercase">
          Condragulations!
        </h1>

        <div className="space-y-4">
          <p className="text-2xl text-pink-200 font-light">
            The winner of All Stars is...
          </p>
          <div className="text-5xl font-bold text-white tracking-widest uppercase scale-110 transform transition-transform">
            {winner.name}
          </div>
          <p className="text-lg text-white/60 italic">
            "You're a winner, baby."
          </p>
        </div>

        <div className="pt-8">
          <Button
            size="lg"
            onClick={() => initializeGame(4)}
            className="w-full text-xl animate-pulse"
          >
            Play Another Season
          </Button>
        </div>
      </div>
    </div>
  );
};
