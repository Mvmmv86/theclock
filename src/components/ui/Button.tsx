"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "outline" | "outline-dark" | "ghost";
  size?: "default" | "sm" | "lg";
  children: React.ReactNode;
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      children,
      isLoading = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-300 ease-out rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-primary-purple text-neutral-white hover:bg-primary-purple/90 focus:ring-primary-purple",
      secondary:
        "bg-neutral-black text-neutral-white hover:bg-neutral-gray-900 focus:ring-neutral-black",
      outline:
        "border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-neutral-white focus:ring-primary-purple",
      "outline-dark":
        "border-2 border-neutral-black text-neutral-black bg-transparent hover:bg-neutral-black hover:text-neutral-white focus:ring-neutral-black",
      ghost:
        "text-neutral-gray-900 hover:bg-neutral-gray-100 focus:ring-neutral-gray-300",
    };

    const sizes = {
      default: "px-4 py-3 text-[16px] font-medium",
      sm: "px-4 py-2 text-body-sm",
      lg: "px-6 py-3 text-[16px] font-medium",
    };

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Carregando...
          </span>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };
