import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-white shadow-pink-500/50 hover:shadow-pink-500/80 border-transparent",
    secondary:
      "bg-white text-fuchsia-700 border-2 border-fuchsia-200 hover:bg-fuchsia-50 hover:border-fuchsia-500",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-red-900/50",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100/50 hover:text-black",
  };

  const sizes = {
    sm: "px-3 py-1 text-xs",
    md: "px-6 py-2 text-sm",
    lg: "px-8 py-3 text-lg",
  };

  return (
    <button
      className={cn(
        "relative font-bold uppercase tracking-widest rounded-full transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 shadow-lg",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};
