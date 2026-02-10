import React from "react";
import { ActionCard as ActionCardType } from "@/types";
import { cn } from "@/lib/utils";

interface ActionCardProps {
  card: ActionCardType;
  onClick?: () => void;
  isSelected?: boolean;
  disabled?: boolean;
}

// Color mapping for card types
const TYPE_STYLES: Record<string, string> = {
  MAIN_STAGE:
    "bg-gradient-to-b from-purple-700 to-indigo-900 border-yellow-400 text-white",
  LIPSTICK:
    "bg-gradient-to-b from-red-500 to-pink-600 border-pink-300 text-white",
  IMMUNITY:
    "bg-gradient-to-b from-yellow-300 to-yellow-500 border-white text-yellow-900",
  NEGATE: "bg-slate-800 border-red-500 text-white",
  STEAL_RANDOM: "bg-green-600 border-green-300 text-white",
  DEFAULT: "bg-white border-gray-300 text-gray-900",
};

export const ActionCardDisplay: React.FC<ActionCardProps> = ({
  card,
  onClick,
  isSelected,
  disabled,
}) => {
  const style = TYPE_STYLES[card.type] || TYPE_STYLES.DEFAULT;

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={cn(
        "relative w-32 h-48 rounded-xl border-4 shadow-lg flex flex-col overflow-hidden transition-all duration-200",
        // Hover & Select effects
        disabled
          ? "opacity-50 cursor-not-allowed grayscale"
          : "cursor-pointer hover:-translate-y-4 hover:shadow-2xl hover:z-10",
        isSelected
          ? "-translate-y-6 shadow-pink-500/50 ring-4 ring-pink-400 z-20"
          : "",
        style,
      )}
    >
      {/* Card Header (Icon/Type) */}
      <div className="p-2 flex justify-between items-center border-b border-white/20">
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
          {card.type.replace("_", " ")}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex-1 p-2 flex flex-col items-center justify-center text-center">
        <h4 className="font-black text-sm uppercase mb-2 leading-none drop-shadow-md">
          {card.name}
        </h4>
        <p className="text-[10px] font-medium leading-tight opacity-90">
          {card.description}
        </p>
      </div>

      {/* Card Footer (Flavor Text) */}
      <div className="p-2 bg-black/20 text-center">
        <p className="text-[9px] italic opacity-75 truncate">
          "{card.flavorText}"
        </p>
      </div>
    </div>
  );
};
