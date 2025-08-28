"use client";

import { useEffect } from "react";
import { useRoast } from "@/contexts/RoastContext";

export function RoastStopper() {
  const { stopRoasting } = useRoast();

  useEffect(() => {
    // Stop roasting when this component mounts (when user reaches roasting page)
    stopRoasting();
  }, [stopRoasting]);

  return null; // This component doesn't render anything
}
