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
  return (
    <div className="bg-card text-card-foreground rounded-xl shadow-sm border border-border p-4 flex items-center justify-between">
      <Link href={`/dashboard/deck/${id}/study`} className="flex-1 flex items-center space-x-3 hover:opacity-90 transition-opacity">
        {/* Color indicator line */}
        <div className="w-1.5 h-12 rounded-full" style={{ backgroundColor: color }} />
        <div>
          <h3 className="font-semibold text-base">{name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Study • {studyCount}/{totalCards} Cards
          </p>
        </div>
      </Link>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="text-muted-foreground">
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
