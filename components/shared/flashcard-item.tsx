"use client";

import { Checkbox } from "@/components/ui/checkbox";

interface FlashcardItemProps {
  id: string;
  frontContent: string;
  boxLevel: number;
  isSelected?: boolean;
  onSelect?: (checked: boolean) => void;
  onClick?: () => void;
}

export function FlashcardItem({ id, frontContent, boxLevel, isSelected, onSelect, onClick }: FlashcardItemProps) {
  // Strip HTML tags for preview
  const plainText = frontContent.replace(/<[^>]+>/g, '');

  return (
    <div 
      className="bg-card text-card-foreground rounded-xl border border-border p-4 flex items-center space-x-3 mb-2 cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={onClick}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox 
          checked={isSelected} 
          onCheckedChange={onSelect}
          className="w-5 h-5 rounded-md border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm truncate">{plainText || "Empty card"}</p>
      </div>
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-border/50">
        <span className="text-xs font-bold text-muted-foreground">{boxLevel}</span>
      </div>
    </div>
  );
}
