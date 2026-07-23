"use client";

import { MoreVertical } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DeckCardProps {
  id: string;
  name: string;
  totalCards: number;
  studyCount: number;
  color?: string;
}

export function DeckCard({ id, name, totalCards, studyCount, color = "#5570F1" }: DeckCardProps) {
  const isFinished = studyCount === 0;

  const content = (
    <div className={`flex-1 flex items-center space-x-3 transition-opacity ${isFinished ? "opacity-50" : "hover:opacity-90"}`}>
      {/* Color indicator line */}
      <div className="w-1.5 h-12 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-base truncate pr-2">{name}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          {isFinished ? "Completed" : "Study"} • {studyCount}/{totalCards} Cards
        </p>
      </div>
    </div>
  );

  return (
    <div className="bg-card text-card-foreground rounded-xl shadow-sm border border-border p-4 flex items-center justify-between">
      {isFinished ? (
        <div className="flex-1">{content}</div>
      ) : (
        <Link href={`/dashboard/deck/${id}/study`} className="flex-1 min-w-0">
          {content}
        </Link>
      )}
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="text-muted-foreground flex-shrink-0">
            <MoreVertical className="w-5 h-5" />
            <span className="sr-only">More options</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44 rounded-xl">
          <DropdownMenuItem asChild>
            <Link href={`/dashboard/deck/${id}/settings`}>Deck Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/dashboard/deck/${id}`}>Cards Settings</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
