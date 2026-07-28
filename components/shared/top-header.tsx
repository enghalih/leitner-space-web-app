"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface TopHeaderProps {
  title: string;
  backHref?: string;
  onBack?: () => void;
  rightNode?: React.ReactNode;
}

export function TopHeader({ title, backHref, onBack, rightNode }: TopHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  return (
    <header className="flex items-center justify-between gap-2 mb-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleBack}
          className="text-foreground hover:opacity-80 transition-opacity p-1 -ml-1 rounded-full focus:outline-none"
          aria-label="Go back"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-foreground">{title}</h1>
      </div>
      {rightNode && <div className="flex items-center gap-2">{rightNode}</div>}
    </header>
  );
}
