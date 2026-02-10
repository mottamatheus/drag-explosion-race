import React from "react";
import { cn } from "@/lib/utils"; // Assuming you have a cn utility, or I can inline it

interface CardProps {
  isFlipped?: boolean;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode; // Usually expects 2 children: Front and Back
}

export const Card: React.FC<CardProps> = ({
  isFlipped = false,
  onClick,
  className,
  children,
}) => {
  return (
    <div
      className={cn(
        "group relative w-48 h-72 perspective-1000 cursor-pointer transition-transform duration-300 hover:scale-105",
        className,
      )}
      onClick={onClick}
    >
      <div
        className={cn(
          "relative w-full h-full transition-all duration-700 [transform-style:preserve-3d]",
          isFlipped ? "[transform:rotateY(180deg)]" : "",
        )}
      >
        {children}
      </div>
    </div>
  );
};

export const CardFace: React.FC<{
  side: "front" | "back";
  className?: string;
  children: React.ReactNode;
}> = ({ side, className, children }) => {
  return (
    <div
      className={cn(
        "absolute inset-0 w-full h-full backface-hidden rounded-xl border-4 shadow-xl overflow-hidden flex flex-col",
        side === "back"
          ? "[transform:rotateY(180deg)] bg-slate-900 border-slate-700"
          : "bg-white border-white",
        className,
      )}
    >
      {children}
    </div>
  );
};
