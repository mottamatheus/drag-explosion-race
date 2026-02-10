// src/components/ui/tooltip.tsx
import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: "top" | "bottom";
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = "bottom",
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={cn("relative inline-block", className)}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}

      {/* Tooltip Body */}
      <div
        className={cn(
          "absolute z-50 px-3 py-2 text-xs font-medium text-white bg-black/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/20 whitespace-nowrap transition-all duration-200 pointer-events-none transform",
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
          position === "top"
            ? "bottom-full left-1/2 -translate-x-1/2 mb-2"
            : "top-full left-1/2 -translate-x-1/2 mt-2",
        )}
      >
        {content}
        {/* Arrow */}
        <div
          className={cn(
            "absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-black/90 rotate-45 border-r border-b border-white/20",
            position === "top"
              ? "bottom-[-5px] border-t-0 border-l-0 border-r border-b"
              : "top-[-5px] border-b-0 border-r-0 border-t border-l",
          )}
        />
      </div>
    </div>
  );
};
