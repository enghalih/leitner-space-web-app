"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

interface FlashcardItemProps {
  id: string;
  frontContent: string;
  boxLevel: number;
  isSelected?: boolean;
  onSelect?: (checked: boolean) => void;
  onClick?: () => void;
}

export function FlashcardItem({
  frontContent,
  boxLevel,
  isSelected,
  onSelect,
  onClick,
}: FlashcardItemProps) {
  // Strip HTML tags for preview
  const plainText = frontContent.replace(/<[^>]+>/g, "");

  return (
    <Card
      className="flex items-center justify-between p-4 mb-2 cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1 pr-2">
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={isSelected}
            onCheckedChange={onSelect}
            className="w-4 h-4 rounded"
          />
        </div>
        <span className="font-bold text-sm text-foreground truncate">
          {plainText || "Empty card"}
        </span>
      </div>
      <span className="font-bold text-sm text-foreground flex-shrink-0">
        {boxLevel}
      </span>
    </Card>
  );
}
