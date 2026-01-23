"use client";

import { forwardRef } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
  error?: string;
}

const Checkbox = forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, error, id, ...props }, ref) => {
  const checkboxId = id || label?.toLowerCase().replace(/\s/g, "-");

  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-3">
        <CheckboxPrimitive.Root
          ref={ref}
          id={checkboxId}
          className={cn(
            "peer h-5 w-5 shrink-0 rounded border-2",
            "border-neutral-gray-300 bg-neutral-white",
            "transition-all duration-300 ease-out",
            "hover:border-primary-purple",
            "focus:outline-none focus:ring-2 focus:ring-primary-purple focus:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "data-[state=checked]:bg-primary-purple data-[state=checked]:border-primary-purple",
            error && "border-red-500",
            className
          )}
          {...props}
        >
          <CheckboxPrimitive.Indicator className="flex items-center justify-center text-neutral-white">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </motion.div>
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label && (
          <label
            htmlFor={checkboxId}
            className="text-caption font-medium text-neutral-gray-700 cursor-pointer select-none leading-tight"
          >
            {label}
          </label>
        )}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-caption text-red-500 ml-8"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

Checkbox.displayName = "Checkbox";

export { Checkbox };
