"use client";

import { MoreVertical } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DeckCardProps {
  id: string;
  name: string;
  studyCount: number;
}

export function DeckCard({ id, name, studyCount }: DeckCardProps) {
  const isCompleted = studyCount === 0;

  return (
    <Card className="flex items-center justify-between">
      {isCompleted ? (
        <div className="flex-1 min-w-0 pr-4 cursor-default">
          <h3 className="font-bold text-base text-foreground truncate mb-1">
            {name}
          </h3>
          <p className="text-sm">
            <span className="text-muted-foreground font-normal">Completed</span>
          </p>
        </div>
      ) : (
        <Link
          href={`/dashboard/deck/${id}/study`}
          className="flex-1 min-w-0 pr-4"
        >
          <h3 className="font-bold text-base text-foreground truncate mb-1">
            {name}
          </h3>
          <p className="text-sm">
            <span className="font-bold text-foreground">{studyCount}</span>{" "}
            <span className="text-muted-foreground font-normal">Cards</span>
          </p>
        </Link>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 rounded-full bg-card text-foreground hover:bg-foreground/5 hover:text-foreground flex-shrink-0"
          >
            <MoreVertical className="w-4 h-4" />
            <span className="sr-only">More options</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44 rounded-lg">
          <DropdownMenuItem asChild>
            <Link href={`/dashboard/deck/${id}`}>Cards Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/dashboard/deck/${id}/settings`}>Deck Settings</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Card>
  );
}
