// components/game/game-log.tsx
import React, { useEffect, useRef } from "react";
import { useGameStore } from "@/store/gameStore";

export const GameLog = () => {
  const { logs } = useGameStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest log
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="fixed right-4 top-24 bottom-32 w-64 pointer-events-none z-30 hidden lg:flex flex-col justify-end">
      <div className="bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/10 shadow-2xl max-h-[50vh] overflow-y-auto pointer-events-auto scrollbar-hide">
        <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
          The Tea ☕
        </h3>

        <div className="space-y-3">
          {logs.map((log, i) => (
            <div
              key={i}
              className="text-sm text-white/90 leading-relaxed animate-in slide-in-from-right-2 duration-300"
            >
              <span className="opacity-50 text-[10px] mr-2">
                {new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              {log}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};
