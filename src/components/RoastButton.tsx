"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useRoast } from "@/contexts/RoastContext";

interface RoastButtonProps {
  newsId: number;
}

export function RoastButton({ newsId }: RoastButtonProps) {
  const router = useRouter();
  const { isRoasting, roastingNewsId, startRoasting } = useRoast();

  const isDisabled = isRoasting && roastingNewsId !== newsId;
  const isCurrentRoasting = isRoasting && roastingNewsId === newsId;

  const handleRoast = () => {
    startRoasting(newsId);
    router.push(`/roast/${newsId}`);
  };

  return (
    <Button
      onClick={handleRoast}
      disabled={isDisabled}
      className={`font-semibold py-2 sm:py-3 px-3 sm:px-6 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
        isDisabled
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : isCurrentRoasting
          ? "bg-red-600 text-white animate-pulse-slow"
          : "bg-red-600 hover:bg-red-700 text-white"
      }`}
    >
      {isCurrentRoasting ? (
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          Generating...
        </div>
      ) : isDisabled ? (
        <div className="flex items-center gap-1 sm:gap-2">
          ⏳ Generating...
        </div>
      ) : (
        <div className="flex items-center gap-1 sm:gap-2">
          🔥 Generate Roasting
        </div>
      )}
    </Button>
  );
}
