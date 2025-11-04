"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface HoverCardProps {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
  contentClassName?: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

export function HoverCard({
  children,
  content,
  className,
  contentClassName,
  side = "top",
  align = "center",
}: HoverCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate positioning classes based on side and align
  const getPositionClasses = () => {
    const baseClasses = "absolute z-50";
    let positionClasses = "";

    switch (side) {
      case "top":
        positionClasses = "bottom-full mb-2";
        break;
      case "bottom":
        positionClasses = "top-full mt-2";
        break;
      case "left":
        positionClasses = "right-full mr-2";
        break;
      case "right":
        positionClasses = "left-full ml-2";
        break;
    }

    if (side === "top" || side === "bottom") {
      switch (align) {
        case "start":
          positionClasses += " left-0";
          break;
        case "center":
          positionClasses += " left-1/2 -translate-x-1/2";
          break;
        case "end":
          positionClasses += " right-0";
          break;
      }
    } else {
      switch (align) {
        case "start":
          positionClasses += " top-0";
          break;
        case "center":
          positionClasses += " top-1/2 -translate-y-1/2";
          break;
        case "end":
          positionClasses += " bottom-0";
          break;
      }
    }

    return cn(baseClasses, positionClasses);
  };

  return (
    <div
      className={cn("relative inline-block", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: side === "top" ? 10 : side === "bottom" ? -10 : 0 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: side === "top" ? 10 : side === "bottom" ? -10 : 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(getPositionClasses(), "pointer-events-none", contentClassName)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="pointer-events-auto">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

