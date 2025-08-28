"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface RoastContextType {
  isRoasting: boolean;
  roastingNewsId: number | null;
  startRoasting: (newsId: number) => void;
  stopRoasting: () => void;
}

const RoastContext = createContext<RoastContextType | undefined>(undefined);

export function RoastProvider({ children }: { children: ReactNode }) {
  const [isRoasting, setIsRoasting] = useState(false);
  const [roastingNewsId, setRoastingNewsId] = useState<number | null>(null);

  const startRoasting = (newsId: number) => {
    setIsRoasting(true);
    setRoastingNewsId(newsId);
  };

  const stopRoasting = () => {
    setIsRoasting(false);
    setRoastingNewsId(null);
  };

  return (
    <RoastContext.Provider
      value={{
        isRoasting,
        roastingNewsId,
        startRoasting,
        stopRoasting,
      }}
    >
      {children}
    </RoastContext.Provider>
  );
}

export function useRoast() {
  const context = useContext(RoastContext);
  if (context === undefined) {
    throw new Error("useRoast must be used within a RoastProvider");
  }
  return context;
}
