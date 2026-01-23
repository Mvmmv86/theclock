"use client";

import { forwardRef, TextareaHTMLAttributes, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const textareaId = id || label?.toLowerCase().replace(/\s/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-[12px] font-medium text-neutral-black mb-1"
          >
            {label}
          </label>
        )}
        <motion.div
          className="relative"
          animate={{
            scale: isFocused ? 1.01 : 1,
          }}
          transition={{ duration: 0.2 }}
        >
          <textarea
            ref={ref}
            id={textareaId}
            className={cn(
              "w-full px-0 py-3 text-[16px] font-medium",
              "bg-transparent border-0 border-b border-neutral-black",
              "transition-all duration-300 ease-out",
              "placeholder:text-neutral-gray-500",
              "focus:outline-none focus:border-b-2 focus:border-primary-purple",
              "resize-none min-h-[48px]",
              // Erro
              error && "border-red-500 focus:border-red-500",
              // Disabled
              "disabled:bg-neutral-gray-50 disabled:cursor-not-allowed",
              className
            )}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              setHasValue(!!e.target.value);
              props.onBlur?.(e);
            }}
            onChange={(e) => {
              setHasValue(!!e.target.value);
              props.onChange?.(e);
            }}
            {...props}
          />
        </motion.div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-caption text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
