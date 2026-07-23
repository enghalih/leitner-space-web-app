"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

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
    <header className="sticky top-0 z-40 flex items-center h-14 px-4 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex-1 flex items-center min-w-0">
        <Button variant="ghost" size="icon" onClick={handleBack} className="-ml-2 mr-2 rounded-full flex-shrink-0">
          <ChevronLeft className="w-6 h-6" />
          <span className="sr-only">Back</span>
        </Button>
        <h1 className="text-lg font-semibold truncate pr-2">{title}</h1>
      </div>
      {rightNode && (
        <div className="flex items-center space-x-2">
          {rightNode}
        </div>
      )}
    </header>
  );
}
